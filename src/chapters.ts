export const pad = (n: number) => String(n).padStart(2, "0");
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export type ChapterId = "haruto" | "doyoung" | "hyunsuk" | "jeongwoo";

export const chapters = [
  {
    id: "haruto" as ChapterId,
    name: "渡边温斗",
    title: "Haruto",
    latin: "WATANABE HARUTO",
    accent: "#2f5fd0",
    page: "#e7edf6",
    condition: "个子高",
    photos: ["haruto/5.png", "haruto/2.png", "haruto/1.png", "haruto/3.png", "haruto/4.png"],
    quotes: [
      [
        "不是说喜欢高个子吗？站过来一点，看看我是不是刚好符合你的标准。",
        "키 큰 사람 좋다며? 이리 와 봐, 네 기준에 딱 맞는지 보게.",
      ],
      ["不用踮脚，我低头看你，刚刚好。", "까치발 안 해도 돼. 내가 고개 숙이면 딱이야."],
    ],
    hand: ["이리 와 봐.", "딱 맞지?"],
    strips: ["come a little closer,", "see if I fit your standard —", "just right."],
    letter:
      "今天回家的路上，我发现一件事。\n\n每次在路口等红灯，你都会悄悄往我的影子里站。\n\n下次不用等红灯了，想站近一点，随时都可以。",
  },
  {
    id: "doyoung" as ChapterId,
    name: "金道荣",
    title: "Doyoung",
    latin: "KIM DOYOUNG",
    accent: "#2f7a6f",
    page: "#f6f5f1",
    condition: "细心体贴",
    photos: ["doyoung/3.png", "doyoung/1.png", "doyoung/2.png", "doyoung/4.png"],
    quotes: [
      ["你不用每次都告诉我怎么做，我会自己注意到的。", "매번 말 안 해도 돼. 내가 알아서 알아챌게."],
      ["毕竟是你，我当然会多留意一点。", "너니까, 당연히 더 신경 쓰는 거지."],
    ],
    hand: ["말 안 해도 알아.", "너니까."],
    strips: [],
    letter: "",
  },
  {
    id: "hyunsuk" as ChapterId,
    name: "崔玹硕",
    title: "Hyun Suk",
    latin: "CHOI HYUN SUK",
    accent: "#8a2f3a",
    page: "#f7f1e7",
    condition: "有钱多金",
    photos: ["hyunsuk/3.png", "hyunsuk/1.png", "hyunsuk/4.png", "hyunsuk/2.png"],
    quotes: [
      [
        "我没有说要给你买下整个世界，不过你喜欢的那家餐厅，应该还订得到位置。",
        "세상을 다 사 주겠다는 건 아니야. 근데 네가 좋아하는 그 식당, 아직 자리 있을걸.",
      ],
      ["喜欢就拿着，账单不用你操心。", "마음에 들면 가져. 계산은 신경 쓰지 마."],
    ],
    hand: ["자리 있어.", "가자."],
    strips: ["not the whole world,", "just your favorite table —", "and whatever you like."],
    letter: "",
  },
  {
    id: "jeongwoo" as ChapterId,
    name: "朴炡禹",
    title: "Jeongwoo",
    latin: "PARK JEONG WOO",
    accent: "#e0457b",
    page: "#fbecef",
    condition: "浪漫惊喜",
    photos: ["jeongwoo/2.png", "jeongwoo/1.png", "jeongwoo/3.png"],
    quotes: [
      [
        "先别问我今天要带你去哪。反正你只需要打扮漂亮，剩下的交给我。",
        "오늘 어디 가는지는 묻지 마. 넌 예쁘게 하고 나오기만 해, 나머지는 내가 할게.",
      ],
      ["不是什么大场面，只是想看你笑一下。", "거창한 건 아니고, 그냥 너 웃는 거 보고 싶어서."],
    ],
    hand: ["어디 가냐고?", "비밀이야."],
    strips: [],
    letter: "",
  },
];

export type Chapter = (typeof chapters)[number];
