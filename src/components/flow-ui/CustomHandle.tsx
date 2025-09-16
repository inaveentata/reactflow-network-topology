import { css } from "@emotion/css";
import { Handle, type HandleProps } from "@xyflow/react";

type CustomHandleProps = HandleProps & {
  status?: 'idle' | 'healthy' | 'problematic';
};

const getHandleStyles = (status: 'idle' | 'healthy' | 'problematic' = 'idle') => {
  switch (status) {
    case 'healthy':
      return {
        background: '#22C55E',
        border: '1px solid #16A34A',
      };
    case 'problematic':
      return {
        background: '#EF4444',
        border: '1px solid #DC2626',
      };
    case 'idle':
    default:
      return {
        background: '#EFEEF3',
        border: '1px solid #AAA5C3',
      };
  }
};

export default function CustomHandle({ status = 'idle', ...props }: CustomHandleProps) {
  const handleStyles = getHandleStyles(status);

  return (
    <Handle
      className={css({
        width: 8,
        height: 8,
        background: handleStyles.background,
        border: handleStyles.border,
        borderRadius: 4,
      })}
      {...props}
    />
  );
}

