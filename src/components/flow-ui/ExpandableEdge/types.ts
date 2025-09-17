import type { EdgeProps, Node, Edge } from '@xyflow/react';

export interface GridNode {
    id: number;
    row: number;
    col: number;
    status: string;
}

export interface GridNodeWithPosition extends GridNode {
    x: number;
    y: number;
}

export interface ExpandableEdgeData {
    gridNodes?: GridNode[];
    nodeCount?: number;
    nodeRadius?: number;
    lineColor?: string;
    healthyColor?: string;
    problematicColor?: string;
    idleColor?: string;
    connectionColor?: string;
    connectionWidth?: number;
    onNodeClick?: (node: GridNodeWithPosition) => void;
    showBackbone?: boolean; // Whether to show the main backbone line
    backboneOnly?: boolean; // If true, only show backbone (no grid nodes)
}

export interface ExpandableEdgeProps<
    EdgeType extends Edge = Edge,
> extends EdgeProps<EdgeType> {
    data?: ExpandableEdgeData;
}

export interface ConnectionPath {
    id: string;
    pathData: string;
    gradientId: string;
}

export interface HorizontalConnection {
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}
