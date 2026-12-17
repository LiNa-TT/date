import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

const paths = {
  book: "M12 6v14m0-14C9 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z",
  left: "M21 12H3m7-7-7 7 7 7",
  right: "M3 12h18m-7-7 7 7-7 7",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  shrink: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
  close: "m5 5 14 14M5 19 19 5",
  check: "m4 12 5 5L20 6",
  bookmark: "M5 3h14v18l-7-5-7 5z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  pen: "M3 21l4-8L18 2l4 4-11 11-8 4Zm4-8 4 4m4-12 4 4M12 21h9",
  diagonal: "M5 19 19 5M6 5h13v13",
  receipt: "M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2V3Zm4 6h6m-6 4h6",
  plus: "M4 12h16M12 4v16",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  minus: "M4 12h16",
};

export function Icon({
  name,
  size = 20,
  fill = false,
}: {
  name: keyof typeof paths;
  size?: number;
  fill?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Sheet({
  label,
  className,
  close,
  children,
  onStep,
}: {
  label: string;
  className: string;
  close: () => void;
  children: ReactNode;
  onStep?: (delta: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`sheet ${className}`}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (onStep && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.preventDefault();
          onStep(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="sheet-inner">
        <button className="sheet-close" aria-label="关闭" onClick={close}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
