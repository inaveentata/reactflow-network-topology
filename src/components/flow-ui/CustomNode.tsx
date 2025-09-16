import { type NodeProps, Position } from "@xyflow/react";
import { Box, Text } from "@chakra-ui/react";
import CustomHandle from "./CustomHandle";
import { css } from "@emotion/css";

type CustomNodeProps = NodeProps & {
  data: {
    label: string;
    ipAddress: string;
    location: string;
    status: 'idle' | 'healthy' | 'problematic';
  };
};

const getStatusStyles = (status: 'idle' | 'healthy' | 'problematic') => {
  switch (status) {
    case 'healthy':
      return {
        background: '#E6FFE6',
        border: '2px solid #22C55E',
        handleColor: '#22C55E'
      };
    case 'problematic':
      return {
        background: '#FEE2E2',
        border: '2px solid #EF4444',
        handleColor: '#EF4444'
      };
    case 'idle':
    default:
      return {
        background: '#EEEBFF',
        border: '1px solid #AAA5C3',
        handleColor: '#AAA5C3'
      };
  }
};

export const CustomNode = ({ data, isConnectable }: CustomNodeProps) => {
  const statusStyles = getStatusStyles(data.status);

  return (
    <Box className={css({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
    })}>
      {/* Node Label - Above the container */}
      <Text
        fontSize="6px"
        fontWeight="medium"
        color="black"
        textAlign="center"
      >
        {data.label}
      </Text>

      {/* Node Container */}
      <Box className={css({
        width: 56,
        height: 40,
        background: statusStyles.background,
        border: statusStyles.border,
        borderRadius: 8,
        padding: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      })}>
        {/* Handles */}
        <CustomHandle
          type="target"
          position={Position.Left}
          id="left"
          status={data.status}
          isConnectable={isConnectable}
        />
        <CustomHandle
          type="source"
          position={Position.Right}
          id="right"
          status={data.status}
          isConnectable={isConnectable}
        />
      </Box>

      {/* IP Address - Below the container */}
      <Text
        fontSize="6px"
        color="gray.600"
        mt={0.5}
        textAlign="center"
      >
        {data.ipAddress}
      </Text>

      {/* Location - Below IP address */}
      <Text
        fontSize="6px"
        color="gray.600"
        textAlign="center"
      >
        {data.location}
      </Text>
    </Box>
  );
};