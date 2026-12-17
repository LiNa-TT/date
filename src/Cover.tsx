import { Shot, Star, Tape, Torn } from "./Collage";
import { chapters } from "./chapters";

export default function Cover({ open, flipping }: { open: () => void; flipping: boolean }) {
  return (
    <button
      className={`cover ${flipping ? "flip" : ""}`}
      onClick={open}
      aria-label="打开恋爱条件手册"
    >
      <span className="cover-face">
        <Torn variant="polka" className="cover-polka" />
        <span className="cover-label">VOL. 2026</span>
        <span className="headline cover-title">
          <span>LOVE CONDITION HANDBOOK</span>
          <b>恋爱条件</b>
          <b className="pink">手册</b>
          <span>四个人 · 四种心动的理由</span>
        </span>
        <span className="cover-strip">
          {chapters.map((c, i) => (
            <span
              key={c.id}
              className="polaroid cover-shot"
              style={{ rotate: `${[-6, 3, -3, 6][i]}deg` }}
            >
              <Shot src={c.photos[0]} className="on" />
              <span className="poly-cap">{c.condition}</span>
            </span>
          ))}
          <Tape className="tape-top" />
        </span>
        <span className="hand-blue cover-hand">
          <span>open me →</span>
        </span>
        <Star className="s-blue" style={{ right: "12%", top: "9%", width: "6%" }} />
        <Star className="s-black" style={{ left: "9%", top: "54%", width: "4%" }} />
        <Star outline className="s-black" style={{ right: "18%", bottom: "16%", width: "5%" }} />
        <Star className="s-pink" style={{ left: "16%", bottom: "9%", width: "4.5%" }} />
      </span>
    </button>
  );
}
