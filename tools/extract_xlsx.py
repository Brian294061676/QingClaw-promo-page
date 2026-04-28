import re
import sys
import zipfile
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional, Tuple
from xml.etree import ElementTree as ET


NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


@dataclass
class SheetGrid:
    name: str
    rows: List[List[str]]


def _read_xml(z: zipfile.ZipFile, name: str) -> ET.Element:
    with z.open(name) as f:
        return ET.fromstring(f.read())


def _col_row_from_a1(a1: str) -> Tuple[Optional[int], Optional[int]]:
    m = re.match(r"([A-Z]+)(\d+)$", a1)
    if not m:
        return None, None
    col_s, row_s = m.group(1), m.group(2)
    col = 0
    for ch in col_s:
        col = col * 26 + (ord(ch) - 64)
    return col, int(row_s)


def _extract_shared_strings(z: zipfile.ZipFile) -> List[str]:
    if "xl/sharedStrings.xml" not in z.namelist():
        return []
    root = _read_xml(z, "xl/sharedStrings.xml")
    out: List[str] = []
    for si in root.findall("m:si", NS):
        texts: List[str] = []
        for t in si.findall(".//m:t", NS):
            texts.append(t.text or "")
        out.append("".join(texts))
    return out


def _cell_value(c: ET.Element, shared: List[str]) -> str:
    t = c.get("t")
    v = c.find("m:v", NS)
    is_ = c.find("m:is", NS)
    if t == "s" and v is not None and v.text:
        idx = int(v.text)
        if 0 <= idx < len(shared):
            return shared[idx]
        return ""
    if t == "inlineStr" and is_ is not None:
        texts = [t_.text or "" for t_ in is_.findall(".//m:t", NS)]
        return "".join(texts)
    if v is not None and v.text is not None:
        return v.text
    return ""


def extract_xlsx_grids(xlsx_path: Path) -> List[SheetGrid]:
    with zipfile.ZipFile(xlsx_path) as z:
        shared = _extract_shared_strings(z)
        sheets = [
            n
            for n in z.namelist()
            if n.startswith("xl/worksheets/sheet") and n.endswith(".xml")
        ]
        sheets.sort(key=lambda s: int(re.findall(r"sheet(\d+)\.xml$", s)[0]))

        grids: List[SheetGrid] = []
        for sheet_xml in sheets:
            root = _read_xml(z, sheet_xml)
            row_maps: List[Tuple[int, Dict[int, str]]] = []
            max_col = 0

            merges: List[Tuple[int, int, int, int]] = []
            merge_root = root.find("m:mergeCells", NS)
            if merge_root is not None:
                for mc in merge_root.findall("m:mergeCell", NS):
                    ref = mc.get("ref")
                    if not ref or ":" not in ref:
                        continue
                    a, b = ref.split(":", 1)
                    c1, r1 = _col_row_from_a1(a)
                    c2, r2 = _col_row_from_a1(b)
                    if None in (c1, r1, c2, r2):
                        continue
                    cmin, cmax = (c1, c2) if c1 <= c2 else (c2, c1)
                    rmin, rmax = (r1, r2) if r1 <= r2 else (r2, r1)
                    merges.append((rmin, rmax, cmin, cmax))

            for r in root.findall(".//m:sheetData/m:row", NS):
                row_num = int(r.get("r") or "0")
                row_cells: Dict[int, str] = {}
                for c in r.findall("m:c", NS):
                    ref = c.get("r")
                    if not ref:
                        continue
                    col, _ = _col_row_from_a1(ref)
                    if not col:
                        continue
                    val = _cell_value(c, shared)
                    if val is None:
                        val = ""
                    val = val.replace("\r", "").strip()
                    if val != "":
                        row_cells[col] = val
                        max_col = max(max_col, col)
                if row_cells:
                    row_maps.append((row_num, row_cells))

            if not row_maps:
                grids.append(SheetGrid(name=sheet_xml, rows=[]))
                continue

            row_maps.sort(key=lambda x: x[0])
            rows: List[List[str]] = []
            for _, m in row_maps:
                arr = [""] * max_col
                for cidx, v in m.items():
                    if 1 <= cidx <= max_col:
                        arr[cidx - 1] = v
                rows.append(arr)

            if merges:
                row_index = {idx: i for i, (idx, _) in enumerate(row_maps)}
                for rmin, rmax, cmin, cmax in merges:
                    top_i = row_index.get(rmin)
                    if top_i is None:
                        continue
                    top_row = rows[top_i]
                    top_left = (
                        top_row[cmin - 1].strip() if 1 <= cmin <= len(top_row) else ""
                    )
                    if top_left == "":
                        continue
                    for rr in range(rmin, rmax + 1):
                        ri = row_index.get(rr)
                        if ri is None:
                            continue
                        for cc in range(cmin, cmax + 1):
                            if 1 <= cc <= len(rows[ri]) and rows[ri][cc - 1].strip() == "":
                                rows[ri][cc - 1] = top_left
            grids.append(SheetGrid(name=sheet_xml, rows=rows))

        return grids


def _print_tsv(grids: List[SheetGrid]) -> None:
    for g in grids:
        print(f"=== {g.name} ===")
        for row in g.rows:
            if any(cell.strip() for cell in row):
                print("\t".join(cell.replace("\n", " ").strip() for cell in row))
        print()


def main(argv: List[str]) -> int:
    xlsx = Path(argv[1]) if len(argv) > 1 else Path("fyi.xlsx")
    if not xlsx.exists():
        print(f"not found: {xlsx}", file=sys.stderr)
        return 2
    grids = extract_xlsx_grids(xlsx)
    _print_tsv(grids)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
