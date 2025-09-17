import type { GetSmartEdgeReturn } from "../CustomEdges/getSmartEdge";
import type { GridNodeWithPosition, ConnectionPath, HorizontalConnection } from "./types";
import { calculateGridLayout } from "./utils";

// Function to get curved connections from backbone to grid nodes
export const getCurvedConnections = (
    nodePositions: GridNodeWithPosition[],
    nodeCount: number,
    smartEdgeData: GetSmartEdgeReturn & { backboneStartX: number; backboneEndX: number; }
): ConnectionPath[] => {
    const connections: ConnectionPath[] = [];

    // Define reference points on the backbone using SmartEdge center
    const leftReferenceX = smartEdgeData.edgeCenterX - (smartEdgeData.backboneEndX - smartEdgeData.backboneStartX) * 0.125;
    const rightReferenceX = smartEdgeData.edgeCenterX + (smartEdgeData.backboneEndX - smartEdgeData.backboneStartX) * 0.125;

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
export const getHorizontalConnections = (
    nodePositions: GridNodeWithPosition[],
    nodeCount: number
): HorizontalConnection[] => {
    const connections: HorizontalConnection[] = [];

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
