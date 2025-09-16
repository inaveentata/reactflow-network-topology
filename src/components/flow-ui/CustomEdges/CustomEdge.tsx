import { useNodes, StepEdge } from "@xyflow/react";
import { SmartEdge } from "./SmartEdge";
import {
    svgDrawOrthogonalStepPath,
    pathfindingAStarNoDiagonal,
} from "./functions";
import type { SmartEdgeOptions } from "./SmartEdge";
import type { Edge, EdgeProps, Node } from "@xyflow/react";
import { useMemo } from "react";

type NodeData = {
    status: 'idle' | 'healthy' | 'problematic';
    label: string;
    ipAddress: string;
    location: string;
};

const CustomEdgeConfiguration: SmartEdgeOptions = {
    drawEdge: svgDrawOrthogonalStepPath,
    generatePath: pathfindingAStarNoDiagonal,
    fallback: StepEdge,
    gridRatio: 5, // Smaller grid for better pathfinding with small nodes
    nodePadding: 5, // Reduced padding for small nodes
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

export function CustomEdge<
    EdgeType extends Edge = Edge,
    NodeType extends Node = Node,
>(props: EdgeProps<EdgeType>) {
    const nodes = useNodes<NodeType>();

    // Get edge status from edge data, fallback to node statuses if not available
    const edgeStatus = (props.data as { status?: string; })?.status;

    let sourceStatus: string = 'idle';
    let targetStatus: string = 'idle';

    if (edgeStatus) {
        // Use edge's own status
        sourceStatus = edgeStatus;
        targetStatus = edgeStatus;
    } else {
        // Fallback to node statuses for backward compatibility
        const sourceNode = nodes.find(node => node.id === props.source);
        const targetNode = nodes.find(node => node.id === props.target);
        sourceStatus = (sourceNode?.data as NodeData)?.status || 'idle';
        targetStatus = (targetNode?.data as NodeData)?.status || 'idle';
    }

    const edgeStyle = useMemo(() =>
        getEdgeStyle(sourceStatus, targetStatus),
        [sourceStatus, targetStatus]
    );

    return (
        <SmartEdge<EdgeType, NodeType>
            {...props}
            options={CustomEdgeConfiguration}
            nodes={nodes}
            style={edgeStyle}
        />
    );
}