export const pad = (n: number) => String(n).padStart(2, "0");
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const moods = [
  ["有点累", "先不用说话了，靠过来歇十分钟，剩下的我来收尾。"],
  ["想安静", "好，我就在旁边坐着，不打扰你，有事随时叫我。"],
  ["小委屈", "不用解释前因后果，我站在你这边，先抱一下。"],
  ["有点凉", "刚好看过天气，外套和温水我都提前带在身上了。"],
];

export const bills = [
  {
    label: "晚餐",
    shop: "Bistro Seine",
    meta: "HANNAM · TABLE 07 · 19:30",
    items: [
      ["时令晚餐套餐 ×2", 250000],
      ["气泡水", 12000],
      ["提拉米苏", 16000],
    ] as [string, number][],
    note: "点甜品前，你说一口都吃不下了。\n后来我只吃到一勺。\n下次还是点一份吧。",
  },
  {
    label: "精品店",
    shop: "Maison Lune",
    meta: "CHEONGDAM · NO. 08518 · 16:35",
    items: [
      ["真丝斜纹方巾", 680000],
      ["小牛皮卡包", 520000],
      ["礼品包装", 0],
    ] as [string, number][],
    note: "方巾选了你在橱窗前\n多看了两眼的那条。\n卡包是给我自己的。",
  },
];

export type Special = "distance" | "mood" | "bill" | "dusk";

export const chapters = [
  {
    name: "渡边温斗",
    title: "Haruto",
    korean: "와타나베 하루토",
    accent: "#8f4f4a",
    photos: ["haruto/5.png", "haruto/2.png", "haruto/1.png", "haruto/3.png", "haruto/4.png"],
    captions: [
      "牛仔外套 · 侧颜",
      "波点卫衣 · 比耶",
      "午后白衣 · 冰饮",
      "白衣 · 比心",
      "眼镜自拍 · 波点",
    ],
    traits: ["个子高", "宽肩长腿", "温柔靠近"],
    specs: [
      ["身高", "183 cm"],
      ["恋爱条件", "个子高"],
      ["相处方式", "主动靠近一点"],
    ],
    quotes: [
      "不是说喜欢高个子吗？\n站过来一点，\n看看我是不是刚好符合你的标准。",
      "不用踮脚，\n低头看你的时候，\n距离刚刚好。",
      "标准是你定的，\n不过我可以主动往你那边\n再靠近一点。",
    ],
    special: { kind: "distance" as Special, label: "距离" },
    letter:
      "今天回家的路上，我发现一件事。\n\n每次在路口等红灯，你都会悄悄往我的影子里站。\n\n下次不用等红灯了，想站近一点，随时都可以。",
    tasks: ["傍晚并肩散步", "把高处的东西拿给你", "拍一张双人拍立得", "冰拿铁，少冰"],
  },
  {
    name: "金道荣",
    title: "Doyoung",
    korean: "김도영",
    accent: "#4f6d6c",
    photos: ["doyoung/3.png", "doyoung/1.png", "doyoung/2.png", "doyoung/4.png"],
    captions: ["衬衫领带 · 脸颊比心", "休息室 · 看手机", "黑皮衣 · 正颜", "黑皮衣 · 侧眸"],
    traits: ["细心", "温柔", "观察力强"],
    specs: [
      ["性格", "细心 · 温柔"],
      ["擅长", "察觉没说出口的情绪"],
      ["相处方式", "不需要你反复解释"],
    ],
    quotes: [
      "你不用每次都告诉我怎么做，\n我会自己注意到的。\n毕竟是你，我当然会多留意一点。",
      "话不用说得那么满，\n你皱一下眉，\n我就知道该往你那边靠一靠。",
      "别人只看你有没有笑，\n我比较在意你今天\n是不是真的觉得轻松。",
    ],
    special: { kind: "mood" as Special, label: "情绪" },
    letter:
      "你发来的那句「没事」，少了一个平常会用的句号。\n\n我没急着问你。\n\n给你留了窗边的位置，也点好了你喜欢的热饮。等你来，我们就坐一会儿。",
    tasks: ["温水，不加冰", "留意你的小情绪", "配合你的步速", "睡前报备，让你安心"],
  },
  {
    name: "崔玹硕",
    title: "Hyun Suk",
    korean: "최현석",
    accent: "#7d3b3b",
    photos: ["hyunsuk/3.png", "hyunsuk/1.png", "hyunsuk/4.png", "hyunsuk/2.png"],
    captions: ["金发 · 舞台上的笑", "紫发 · 眨眼", "灰色针织 · 低头", "墨镜 · 伸手"],
    traits: ["低调", "有品位", "日子过得舒服"],
    specs: [
      ["生活", "舒适 · 有质感"],
      ["消费观", "有实力，但不炫耀"],
      ["约会", "订好你喜欢的那家餐厅"],
    ],
    quotes: [
      "我没有说要给你买下整个世界，\n不过你喜欢的那家餐厅，\n应该还订得到位置。",
      "靠窗的位置留好了。\n别赶，慢慢走过来就好，\n我在门口等你。",
      "丝巾挑了好久，\n最后还是选了你在橱窗前\n多看了两眼的那条。",
    ],
    special: { kind: "bill" as Special, label: "账单" },
    letter:
      "上次散步，你隔着玻璃指了指那家餐厅，说窗边的灯很好看。\n\n周五七点半，那盏灯下面的双人桌是我们的了。\n\n吃完饭，我想和你沿着河边走回去。",
    tasks: ["订好周五的双人桌", "取回那条真丝方巾", "挑一枝白芍药", "沿着河边散步回家"],
  },
  {
    name: "桃子",
    title: "Taozi",
    korean: "Peach",
    accent: "#a0626b",
    photos: ["paper/sunset.webp"],
    captions: ["粉色的晚霞"],
    traits: ["晚霞", "画笔", "暮色"],
    specs: [
      ["喜欢", "晚霞 · 画画"],
      ["今日心情", "闪闪发光"],
      ["想做的事", "把快乐多留一会儿"],
    ],
    quotes: ["今天也有一点点闪光。\n把喜欢的事多做一遍，\n把快乐也多留一会儿。"],
    special: { kind: "dusk" as Special, label: "晚霞" },
    letter:
      "今天的落日有点像一颗熟透了的桃子。\n\n画下它的时候，第一反应就是想给你看看。\n\n现在把这片晚霞寄给你。",
    tasks: ["挑选新的贴纸", "给旧照片写日期", "画一张晚霞小插画", "和朋友分享歌单"],
  },
];

export type Chapter = (typeof chapters)[number];
