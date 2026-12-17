import { useState } from "react";
import { Icon, Sheet } from "./Controls";
import "./receipts.css";

type Item = [name: string, qty: number, unitPrice: number];

const receipts = {
  dinner: {
    label: "晚餐账单",
    number: "04217",
    time: "21:06",
    items: [
      ["时令晚餐套餐", 2, 125000],
      ["气泡水", 1, 12000],
      ["提拉米苏", 1, 16000],
    ] as Item[],
    memory:
      "点甜品前，你说一口都吃不下了。\n\n后来我只吃到一勺。\n\n下次还是点一份吧，喜欢看你把盘子一点一点挪到自己面前。",
  },
  boutique: {
    label: "精品店小票",
    number: "08518",
    time: "16:35",
    items: [
      ["真丝斜纹方巾", 1, 680000],
      ["小牛皮卡包", 1, 520000],
      ["礼品包装", 1, 0],
    ] as Item[],
    memory:
      "你把方巾系在包上的时候，我才发现，奶油色和你那件旧风衣也很配。\n\n卡包是给我自己的。\n第一张放进去的，就是今晚的餐单。",
  },
};

export type ReceiptId = keyof typeof receipts;
const won = (amount: number) => amount.toLocaleString("en-US");

function Ticket({ id }: { id: ReceiptId }) {
  const bill = receipts[id];
  const dinner = id === "dinner";
  const total = bill.items.reduce((sum, [, qty, price]) => sum + qty * price, 0);
  return (
    <span className={`ticket ticket-${id}`}>
      <strong>{dinner ? "Guest Check" : "MAISON LUNE"}</strong>
      <span className="ticket-place">{dinner ? "BISTRO  ·  HANNAM" : "CHEONGDAM  ·  SEOUL"}</span>
      {dinner ? (
        <span className="table-info">
          <span>
            TABLE<b>07</b>
          </span>
          <span>
            GUESTS<b>2</b>
          </span>
          <span>
            CHECK NO.<b>{bill.number}</b>
          </span>
        </span>
      ) : (
        <span className="retail-info">
          SALES RECEIPT <span>№ {bill.number}</span>
        </span>
      )}
      <span className="ticket-date">
        FRI · 04 / 21 <span>{bill.time}</span>
      </span>
      <span className="order-grid">
        <span className="order-line">
          <span>QTY</span>
          <span>ITEM</span>
          <span>KRW</span>
        </span>
        {bill.items.map(([item, qty, price]) => (
          <span className="order-line" key={item}>
            <span>{qty}</span>
            <span>{item}</span>
            <span>{won(qty * price)}</span>
          </span>
        ))}
      </span>
      <span className="order-total">
        TOTAL <span>₩ {won(total)}</span>
      </span>
      {dinner ? (
        <span className="ticket-thanks">Thank you!</span>
      ) : (
        <span className="ticket-code">
          <i aria-hidden="true" />* 0 4 2 1 0 8 5 1 8 *<span>PAID</span>
        </span>
      )}
    </span>
  );
}

export function ReceiptCutout({ id, open }: { id: ReceiptId; open: () => void }) {
  const label = `查看${receipts[id].label}`;
  return (
    <button
      className={`receipt-cutout cutout-${id}`}
      aria-label={label}
      title={label}
      onClick={open}
    >
      <Ticket id={id} />
      {id === "boutique" && <span className="tape" />}
    </button>
  );
}

export default function ReceiptAlbum({
  initial,
  close,
}: {
  initial: ReceiptId;
  close: () => void;
}) {
  const [id, setId] = useState(initial);
  const [flipped, setFlipped] = useState(false);
  function change() {
    setFlipped(false);
    setId(id === "dinner" ? "boutique" : "dinner");
  }
  return (
    <Sheet className="receipt-album" label="崔玹硕的票据收藏" close={close} onStep={change}>
      <div className="eyebrow">Hyun Suk &nbsp; / &nbsp; Receipts</div>
      <div className="receipt-nav flex items-center justify-between">
        <button onClick={change} aria-label="上一张票据">
          <Icon name="left" />
        </button>
        <span aria-live="polite">
          {receipts[id].label}　0{id === "dinner" ? 1 : 2} / 02
        </span>
        <button onClick={change} aria-label="下一张票据">
          <Icon name="right" />
        </button>
      </div>
      <button className="receipt-flip" onClick={() => setFlipped(!flipped)} aria-pressed={flipped}>
        <span key={id} className="ticket-turn">
          <span className="ticket-front" aria-hidden={flipped}>
            <Ticket id={id} />
          </span>
          <span className={`ticket-back ticket-${id}`} aria-hidden={!flipped}>
            <span>04 / 21　SEOUL</span>
            {receipts[id].memory}
            <span>Hyun Suk</span>
          </span>
        </span>
        <span className="flip-label">{flipped ? "翻回账单正面" : "翻面看他的留言"}</span>
      </button>
    </Sheet>
  );
}
