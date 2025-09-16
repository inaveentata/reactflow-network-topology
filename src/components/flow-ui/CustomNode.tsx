import { type NodeProps, Position } from "@xyflow/react";
import { Box, Text } from "@chakra-ui/react";
import CustomHandle from "./CustomHandle";
import { css } from "@emotion/css";

type CustomNodeProps = NodeProps & {
  data: {
    label: string;
  };
};

export const CustomNode = ({ data }: CustomNodeProps) => {
  return (
    <Box className={css({
      width: 56,
      height: 40,
      background: "#EEEBFF",
      borderRadius: 8,
      padding: 4,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    })}>
      <Text>{data.label}</Text>
      <CustomHandle style={{ left: 9, top: 2 }} type="source" position={Position.Top} id="left" />
      <CustomHandle style={{ left: 39, top: 2 }} type="target" position={Position.Top} id="right" />
    </Box>
  );
};