import { useRef } from "react";
import Arrow from "./Arrow";
import { useMagnetic } from "../hooks/useMagnetic";

export default function Button({ href, variant = "primary", children, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref);

  return (
    <a ref={ref} className={`btn btn-${variant}`} href={href} {...rest}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}
