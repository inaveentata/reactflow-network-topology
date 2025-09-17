import type { GetSmartEdgeReturn } from "../CustomEdges/getSmartEdge";
import type { GridNode } from "./types";

export interface GridLayoutResult {
    pattern: number[];
    rows: number;
}

// Dynamic grid calculation function based on network complexity
export const calculateGridLayout = (nodeCount: number): GridLayoutResult => {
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
export const generateGridNodes = (
    nodes: GridNode[] | undefined,
    nodeCount: number
): GridNode[] => {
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
export const calculateDynamicNodeCount = (
    sourceX: number,
    sourceY: number,
    targetX: number,
    targetY: number,
    providedNodeCount?: number
): number => {
    if (providedNodeCount) {
        return providedNodeCount; // Use provided node count if available
    }

    // Calculate distance between source and target
    const distance = Math.sqrt(Math.pow(targetX - sourceX, 2) + Math.pow(targetY - sourceY, 2));

    // Base node count on distance and add some randomness for network complexity
    const baseCount = Math.max(4, Math.min(24, Math.floor(distance / 40)));

    // Add variation based on edge position to simulate network complexity
    const variation = Math.floor(Math.random() * 4) - 2; // -2 to +2 variation

    return Math.max(3, baseCount + variation);
};

// Function to calculate grid position for a node
export const getGridPosition = (
    row: number,
    col: number,
    nodeCount: number,
    smartEdgeData: GetSmartEdgeReturn & { backboneStartX: number; backboneEndX: number; },
    nodeSpacing: number = 10,
    backboneOffset: number = 12
) => {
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
