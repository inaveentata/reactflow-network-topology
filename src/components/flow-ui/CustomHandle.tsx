import { css } from "@emotion/css";
import { Handle, type HandleProps } from "@xyflow/react";

export default function CustomHandle(props: HandleProps) {
  return (
    <Handle
      className={css({
        width: 8,
        height: 8,
        background: "#EFEEF3",
        border: "1px solid #AAA5C3",
        borderRadius: 4,
      })}
      {...props}
    />
 
  );
}

