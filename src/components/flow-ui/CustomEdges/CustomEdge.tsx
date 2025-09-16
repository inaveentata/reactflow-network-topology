import { StepEdge, useNodes } from "@xyflow/react";
import type { EdgeProps } from "@xyflow/react";
import { useMemo } from "react";

type NodeData = {
    status: 'idle' | 'healthy' | 'problematic';
    label: string;
    ipAddress: string;
    location: string;
};

// Status-based color logic
const getEdgeColor = (sourceStatus: string, targetStatus: string) => {
    if (sourceStatus === 'healthy' && targetStatus === 'healthy') {
        return '#22C55E'; // Green
    }
    if (sourceStatus === 'problematic' && targetStatus === 'problematic') {
        return '#EF4444'; // Red
    }
    if (sourceStatus === 'idle' && targetStatus === 'idle') {
        return '#6B7280'; // Gray
    }
    // Mixed statuses - use gradient or default to green
    return '#22C55E';
};

const getEdgeStyle = (sourceStatus: string, targetStatus: string) => {
    const color = getEdgeColor(sourceStatus, targetStatus);

    return {
        stroke: color,
        strokeWidth: 2,
        fill: 'none',
    };
};

export function CustomEdge(props: EdgeProps) {
    const nodes = useNodes();

    // Find source and target nodes to get their status
    const sourceNode = nodes.find(node => node.id === props.source);
    const targetNode = nodes.find(node => node.id === props.target);

    const sourceStatus: string = (sourceNode?.data as NodeData)?.status || 'idle';
    const targetStatus: string = (targetNode?.data as NodeData)?.status || 'idle';

    const edgeStyle = useMemo(() =>
        getEdgeStyle(sourceStatus, targetStatus),
        [sourceStatus, targetStatus]
    );

    return (
        <StepEdge
            {...props}
            style={edgeStyle}
        />
    );
}