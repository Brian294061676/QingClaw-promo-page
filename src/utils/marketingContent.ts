export type ComparisonRow = {
  dimension: string
  openClaw: string
  qingClaw: string
  qingClawBox: string
}

export const productName = "小龙虾盒子"
export const productNameEn = "QingClaw + 盒子"

export const comparisonRows: ComparisonRow[] = [
  {
    dimension: "产品定位",
    openClaw: "技术底座，不适合小白使用",
    qingClaw: "轻流内的业务AI助手",
    qingClawBox: "私有化硬件载体",
  },
  {
    dimension: "部署门槛",
    openClaw: "需懂部署、依赖、网络和API Key",
    qingClaw: "安装客户端",
    qingClawBox: "预装预配，插电联网即可启用",
  },
  {
    dimension: "使用入口",
    openClaw: "多聊天软件接入，但配置复杂",
    qingClaw: "客户端对话操作",
    qingClawBox: "客户端访问内网IP地址",
  },
  {
    dimension: "业务闭环",
    openClaw: "通用工具调用，业务适配要自建",
    qingClaw: "与轻流打通，支持查数据、看流程、处理审批...",
    qingClawBox: "与轻流打通，支持查数据、看流程、处理审批...",
  },
  {
    dimension: "技能支持情况",
    openClaw: "需自行开发或安装Skills",
    qingClaw: "支持轻流MCP",
    qingClawBox: "支持50个Skills，将龙虾盒子变成24小时在线的数字员工",
  },
  {
    dimension: "安全隔离",
    openClaw: "装在主力电脑风险较高",
    qingClaw: "平台权限体系内运行",
    qingClawBox: "独立盒子数据隔离，如有本地算力一体机还可将大模型也本地化",
  },
  {
    dimension: "持续在线",
    openClaw: "需自备服务器或长期占用电脑",
    qingClaw: "运行在PC客户端上",
    qingClawBox: "低功耗7×24小时常开",
  },
  {
    dimension: "商业卖点",
    openClaw: "适合开发者与极客",
    qingClaw: "适合轻流存量客户",
    qingClawBox: "适合企业整体解决方案",
  },
]

export const pricing = {
  item: "QingClaw 1个客户端账号1年授权",
  intro: "与轻流账号统一，使用过程中消耗的Tokens全部对接进流币系统",
  price: "400元",
  addOnUnitPrice: "400元/个（从第2个起）",
  newPolicies: [
    "一次性购买10个以上账号的，赠送对应数量的QingClaw盒子；",
    "后续每增购1台，再赠送1台QingClaw盒子；",
    "一次性购买20个以上账号的，还赠送盒子初始化部署服务。",
    "一次性购买50个以上账号的，再赠送半天使用培训。",
  ],
}

export const scenarios = [
  {
    title: "流程审批助手",
    desc: "在轻流内跟进审批进度，提醒待办、补全字段、输出结论。",
  },
  {
    title: "数据查询与口径解释",
    desc: "用自然语言查轻流数据，自动解释口径并生成可复制结论。",
  },
  {
    title: "知识问答与SOP",
    desc: "把常见问题与SOP沉淀为企业知识，减少人工答疑成本。",
  },
]

export const sellingPoints = [
  {
    title: "即插即用",
    desc: "预装预配，插电联网即可启用。",
  },
  {
    title: "业务闭环",
    desc: "与轻流打通：查数据、看流程、处理审批...",
  },
  {
    title: "7×24 在线",
    desc: "低功耗常开，把盒子变成稳定在线的数字员工。",
  },
]

export const faq = [
  {
    q: "Q：为什么要用“盒子”而不是装在电脑上？",
    a: "独立硬件载体更便于隔离与7×24运行，减少对主力电脑/服务器的依赖。",
  },
  {
    q: "Q：赠送政策怎么计算？",
    a: "按定价区块“QingClaw盒子”规则执行：10个/20个/50个节点对应不同赠送权益。",
  },
  {
    q: "Q：购买账号后，盒子如何发放与交付？",
    a: "按购买数量与赠送政策发放对应数量盒子；如需初始化部署服务与培训，按20个/50个节点权益执行。",
  },
  {
    q: "Q：部署门槛到底低在哪里？",
    a: "QingClaw+盒子为预装预配形态，插电联网即可启用；无需自行处理部署、依赖、网络和API Key等复杂项。",
  },
  {
    q: "Q：访问入口是什么？",
    a: "通过客户端访问盒子的内网IP地址；适合企业内网环境，便于网络隔离与权限管控。",
  },
  {
    q: "Q：能做哪些业务闭环？",
    a: "与轻流打通，支持查数据、看流程、处理审批等业务动作，减少“只聊天不落地”的断点。",
  },
  {
    q: "Q：Tokens怎么计费？",
    a: "QingClaw账号与轻流账号统一，使用过程中消耗的Tokens全部对接进流币系统；具体以合同与计费规则为准。",
  },
  {
    q: "Q：技能（Skills）怎么扩展？",
    a: "默认支持50个Skills，并支持轻流MCP扩展；企业可按场景接入更多能力，把盒子变成24小时在线的数字员工。",
  },
  {
    q: "Q：安全隔离怎么做？能不能把大模型也本地化？",
    a: "盒子作为独立硬件载体实现数据隔离；如有本地算力一体机，还可将大模型也本地化，实现更高等级的私有化。",
  },
]
