import type { EdgeProps, Node, Edge } from '@xyflow/react';
import { useNodes, StepEdge } from "@xyflow/react";
import { SmartEdge } from "./CustomEdges/SmartEdge";
import {
    svgDrawOrthogonalStepPath,
    pathfindingAStarNoDiagonal,
} from "./CustomEdges/functions";
import type { SmartEdgeOptions } from "./CustomEdges/SmartEdge";
import { getSmartEdge } from "./CustomEdges/getSmartEdge";
import { useMemo } from 'react';

interface ExpandableEdgeProps<
    EdgeType extends Edge = Edge,
> extends EdgeProps<EdgeType> {
    data?: {
        gridNodes?: Array<{ id: number; row: number; col: number; status: string; }>;
        nodeCount?: number;
        nodeRadius?: number;
        lineColor?: string;
        healthyColor?: string;
        problematicColor?: string;
        idleColor?: string;
        connectionColor?: string;
        connectionWidth?: number;
        onNodeClick?: (node: { id: number; row: number; col: number; status: string; x: number; y: number; }) => void;
        showBackbone?: boolean; // Whether to show the main backbone line
        backboneOnly?: boolean; // If true, only show backbone (no grid nodes)
    };
}

// SmartEdge configuration for the backbone
const ExpandableEdgeConfiguration: SmartEdgeOptions = {
    drawEdge: svgDrawOrthogonalStepPath,
    generatePath: pathfindingAStarNoDiagonal,
    fallback: StepEdge,
    gridRatio: 5,
    nodePadding: 5,
};

export function ExpandableEdge<
    EdgeType extends Edge = Edge,
    NodeType extends Node = Node,
>(props: ExpandableEdgeProps<EdgeType>) {
    const nodes = useNodes<NodeType>();
    const { data, style = {}, sourceX, sourceY, targetX, targetY } = props;

    // Get the actual SmartEdge path data for accurate positioning
    const smartEdgeData = useMemo(() => {
        const result = getSmartEdge({
            sourceX,
            sourceY,
            targetX,
            targetY,
            sourcePosition: props.sourcePosition,
            targetPosition: props.targetPosition,
            nodes,
            options: ExpandableEdgeConfiguration,
        });

        if (result instanceof Error) {
            // Fallback to simple positioning if SmartEdge fails
            return {
                edgeCenterX: (sourceX + targetX) / 2,
                edgeCenterY: (sourceY + targetY) / 2,
                backboneStartX: sourceX,
                backboneStartY: sourceY,
                backboneEndX: targetX,
                backboneEndY: targetY,
            };
        }

        return {
            ...result,
            backboneStartX: sourceX,
            backboneStartY: sourceY,
            backboneEndX: targetX,
            backboneEndY: targetY,
        };
    }, [sourceX, sourceY, targetX, targetY, props.sourcePosition, props.targetPosition, nodes]);

    // Early return if only backbone is needed
    if (data?.backboneOnly) {
        return (
            <SmartEdge<EdgeType, NodeType>
                {...props}
                options={ExpandableEdgeConfiguration}
                nodes={nodes}
                style={style}
            />
        );
    }

    // Use SmartEdge center point for backbone positioning
    const backboneStartX = smartEdgeData.backboneStartX;
    const backboneEndX = smartEdgeData.backboneEndX;

    // Dynamic grid calculation function based on network complexity
    const calculateGridLayout = (nodeCount: number) => {
        // Calculate optimal number of rows based on node count
        let rows: number;
        if (nodeCount <= 6) {
            rows = 2; // Small networks use 2 rows
        } else if (nodeCount <= 12) {
            rows = 3; // Medium networks use 3 rows
        } else if (nodeCount <= 20) {
            rows = 4; // Large networks use 4 rows
        } else {
            rows = Math.min(6, Math.ceil(Math.sqrt(nodeCount))); // Very large networks use up to 6 rows
        }

        const base = Math.floor(nodeCount / rows);
        const remainder = nodeCount % rows;

        // Start with all rows having the base count
        const pattern = Array(rows).fill(base);

        // Distribute remainder more evenly across rows
        for (let i = 0; i < remainder; i++) {
            const rowIndex = Math.floor(i / 2) % rows;
            pattern[rowIndex]++;
        }

        return { pattern, rows };
    };

    // Generate dynamic grid nodes based on provided data or default
    const generateGridNodes = (nodes: Array<{ id: number; row: number; col: number; status: string; }> | undefined, nodeCount: number) => {
        if (nodes) {
            return nodes; // Use provided nodes if available
        }

        // Generate default nodes with dynamic layout
        const { pattern } = calculateGridLayout(nodeCount);
        const generatedNodes = [];
        let nodeId = 1;

        for (let row = 0; row < pattern.length; row++) {
            const nodesInRow = pattern[row];
            for (let col = 0; col < nodesInRow; col++) {
                // Generate status based on position (some variety)
                const status = nodeId % 7 === 0 ? 'problematic' : 'healthy';

                generatedNodes.push({
                    id: nodeId,
                    row,
                    col,
                    status
                });
                nodeId++;
            }
        }

        return generatedNodes;
    };

    // Calculate dynamic node count based on edge distance and complexity
    const calculateDynamicNodeCount = () => {
        if (data?.nodeCount) {
            return data.nodeCount; // Use provided node count if available
        }

        // Calculate distance between source and target
        const distance = Math.sqrt(Math.pow(targetX - sourceX, 2) + Math.pow(targetY - sourceY, 2));

        // Base node count on distance and add some randomness for network complexity
        const baseCount = Math.max(4, Math.min(24, Math.floor(distance / 40)));

        // Add variation based on edge position to simulate network complexity
        const variation = Math.floor(Math.random() * 4) - 2; // -2 to +2 variation

        return Math.max(3, baseCount + variation);
    };

    const nodeCount = calculateDynamicNodeCount();
    const gridNodes = generateGridNodes(data?.gridNodes, nodeCount);
    const nodeRadius = data?.nodeRadius || 2.55;
    const healthyColor = data?.healthyColor || '#10b981';
    const problematicColor = data?.problematicColor || '#ef4444';
    const idleColor = data?.idleColor || '#6b7280';
    const connectionColor = data?.connectionColor || '#a9a5c0';
    const connectionWidth = data?.connectionWidth || 1;

    // Grid configuration
    const nodeSpacing = 10; // Horizontal spacing between nodes
    const backboneOffset = 12; // Distance from backbone to first row

    // Function to calculate grid position for a node
    const getGridPosition = (row: number, col: number) => {
        // Get the pattern to determine how many nodes are in each row
        const { pattern, rows } = calculateGridLayout(nodeCount);
        const maxCols = pattern[row] || 1; // Get actual number of nodes in this row

        const totalWidth = (maxCols - 1) * nodeSpacing;
        const startX = smartEdgeData.edgeCenterX - totalWidth / 2;

        const x = startX + col * nodeSpacing;

        // Calculate Y position based on row - dynamically space rows
        const totalRowHeight = (rows - 1) * backboneOffset * 0.8;
        const rowSpacing = rows > 1 ? totalRowHeight / (rows - 1) : 0;

        let y;
        if (rows === 1) {
            y = smartEdgeData.edgeCenterY; // Single row at SmartEdge center level
        } else {
            // Distribute rows evenly above and below the SmartEdge center
            const midRow = (rows - 1) / 2;
            y = smartEdgeData.edgeCenterY + (row - midRow) * rowSpacing;
        }

        return { x, y };
    };

    // Function to get curved connections from backbone to grid nodes
    const getCurvedConnections = () => {
        const connections: Array<{
            id: string;
            pathData: string;
            gradientId: string;
        }> = [];

        // Define reference points on the backbone using SmartEdge center
        const leftReferenceX = smartEdgeData.edgeCenterX - (backboneEndX - backboneStartX) * 0.125;
        const rightReferenceX = smartEdgeData.edgeCenterX + (backboneEndX - backboneStartX) * 0.125;

        // Create curved connections for each row
        const { rows } = calculateGridLayout(nodeCount);
        for (let row = 0; row < rows; row++) {
            const rowNodes = nodePositions.filter(node => node.row === row);

            if (rowNodes.length > 0) {
                const firstNode = rowNodes[0];
                const lastNode = rowNodes[rowNodes.length - 1];

                // Curved connection from left reference point to first node
                const leftControlX = leftReferenceX + (firstNode.x - leftReferenceX) * 0.1;
                const leftControlY = smartEdgeData.edgeCenterY + (firstNode.y - smartEdgeData.edgeCenterY) * 0.25;
                const leftPath = `M ${leftReferenceX} ${smartEdgeData.edgeCenterY} Q ${leftControlX} ${leftControlY} ${firstNode.x} ${firstNode.y}`;

                connections.push({
                    id: `curved-first-${row}`,
                    pathData: leftPath,
                    gradientId: `gradient-first-${row}`
                });

                // Curved connection from right reference point to last node (only if different from first)
                if (rowNodes.length > 1) {
                    const rightControlX = rightReferenceX + (lastNode.x - rightReferenceX) * 0.1;
                    const rightControlY = smartEdgeData.edgeCenterY + (lastNode.y - smartEdgeData.edgeCenterY) * 0.25;
                    const rightPath = `M ${rightReferenceX} ${smartEdgeData.edgeCenterY} Q ${rightControlX} ${rightControlY} ${lastNode.x} ${lastNode.y}`;

                    connections.push({
                        id: `curved-last-${row}`,
                        pathData: rightPath,
                        gradientId: `gradient-last-${row}`
                    });
                }
            }
        }

        return connections;
    };

    // Function to get horizontal connections between first and last nodes in each row
    const getHorizontalConnections = () => {
        const connections = [];

        // Create connections for each row
        const { rows } = calculateGridLayout(nodeCount);
        for (let row = 0; row < rows; row++) {
            const rowNodes = nodePositions.filter(node => node.row === row);

            // Only connect first and last nodes in each row
            if (rowNodes.length > 1) {
                const firstNode = rowNodes[0];
                const lastNode = rowNodes[rowNodes.length - 1];

                connections.push({
                    id: `horizontal-${firstNode.id}-${lastNode.id}`,
                    x1: firstNode.x,
                    y1: firstNode.y,
                    x2: lastNode.x,
                    y2: lastNode.y
                });
            }
        }

        return connections;
    };

    // Calculate positions for all grid nodes
    const nodePositions = gridNodes.map((node: { id: number; row: number; col: number; status: string; }) => ({
        ...node,
        ...getGridPosition(node.row, node.col)
    }));

    // Get curved and horizontal connections
    const curvedConnections = getCurvedConnections();
    const horizontalConnections = getHorizontalConnections();

    return (
        <g>
            {/* SmartEdge backbone with intelligent pathfinding */}
            {(data?.showBackbone !== false) && (
                <SmartEdge<EdgeType, NodeType>
                    {...props}
                    options={ExpandableEdgeConfiguration}
                    nodes={nodes}
                    style={{
                        ...style,
                        stroke: '#22C55E', // Green color for backbone
                        strokeWidth: 2,
                    }}
                />
            )}

            {/* Render curved connections from backbone to nodes */}
            {curvedConnections.map((connection: { id: string; pathData: string; gradientId: string; }) => (
                <path
                    key={connection.id}
                    d={connection.pathData}
                    stroke={`url(#${connection.gradientId})`}
                    strokeWidth={connectionWidth}
                    fill="none"
                />
            ))}

            {/* Render horizontal connections between adjacent nodes */}
            {horizontalConnections.map((connection) => (
                <line
                    key={connection.id}
                    x1={connection.x1}
                    y1={connection.y1}
                    x2={connection.x2}
                    y2={connection.y2}
                    stroke={connectionColor}
                    strokeWidth={connectionWidth}
                    fill="none"
                />
            ))}

            {/* Render grid nodes */}
            {nodePositions.map((node: { id: number; row: number; col: number; status: string; x: number; y: number; }) => (

                <g key={node.id}>
                    <circle
                        cx={node.x}
                        cy={node.y}
                        r={nodeRadius}
                        stroke="white"
                        strokeWidth={1}
                        fill={
                            node.status === 'healthy' ? healthyColor :
                                node.status === 'problematic' ? problematicColor :
                                    idleColor
                        }
                    >
                        <title>{`Node ${node.id}: ${node.status}`}</title>
                    </circle>
                </g>
            ))}

            {/* Gradient definitions */}
            <defs>
                {curvedConnections.map((connection: { id: string; pathData: string; gradientId: string; }) => (
                    <linearGradient
                        key={connection.gradientId}
                        id={connection.gradientId}
                        x1={smartEdgeData.edgeCenterX - 50}
                        y1={smartEdgeData.edgeCenterY}
                        x2={smartEdgeData.edgeCenterX + 50}
                        y2={smartEdgeData.edgeCenterY}
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop
                            offset={0.3}
                            stopColor={connectionColor}
                            stopOpacity={1}
                        />
                        <stop
                            offset={0.7}
                            stopColor={connectionColor}
                            stopOpacity={0.8}
                        />
                    </linearGradient>
                ))}
            </defs>
        </g>
    );
}