import s from "./Pin.module.css";

// Wraps content so it looks taped to the page. `tilt` is in degrees (0 = straight).
export default function Pin({ tilt = 0, as: Tag = "div", className = "", children }) {
  return (
    <Tag className={`${s.pin} ${className}`} style={{ "--r": `${tilt}deg` }}>
      {children}
    </Tag>
  );
}
