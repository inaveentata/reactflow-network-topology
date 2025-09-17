import type { Node, Edge } from '@xyflow/react';
import { useNodes } from "@xyflow/react";
import { SmartEdge } from "../CustomEdges/SmartEdge";
import { getSmartEdge } from "../CustomEdges/getSmartEdge";
import { useMemo } from 'react';

import type { ExpandableEdgeProps, GridNodeWithPosition } from "./types";
import { ExpandableEdgeConfiguration, defaultConfig } from "./config";
import {
    calculateDynamicNodeCount,
    generateGridNodes,
    getGridPosition
} from "./utils";
import { getCurvedConnections, getHorizontalConnections } from "./connections";
import { GridNodes } from "./GridNodes";
import { Connections } from "./Connections";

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

    // Configuration
    const nodeCount = calculateDynamicNodeCount(sourceX, sourceY, targetX, targetY, data?.nodeCount);
    const gridNodes = generateGridNodes(data?.gridNodes, nodeCount);
    const nodeRadius = data?.nodeRadius || defaultConfig.nodeRadius;
    const healthyColor = data?.healthyColor || defaultConfig.healthyColor;
    const problematicColor = data?.problematicColor || defaultConfig.problematicColor;
    const idleColor = data?.idleColor || defaultConfig.idleColor;
    const connectionColor = data?.connectionColor || defaultConfig.connectionColor;
    const connectionWidth = data?.connectionWidth || defaultConfig.connectionWidth;

    // Calculate positions for all grid nodes
    const nodePositions: GridNodeWithPosition[] = gridNodes.map((node) => ({
        ...node,
        ...getGridPosition(
            node.row,
            node.col,
            nodeCount,
            smartEdgeData,
            defaultConfig.nodeSpacing,
            defaultConfig.backboneOffset
        )
    }));

    // Get curved and horizontal connections
    const curvedConnections = getCurvedConnections(nodePositions, nodeCount, smartEdgeData);
    const horizontalConnections = getHorizontalConnections(nodePositions, nodeCount);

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

            {/* Render connections */}
            <Connections
                curvedConnections={curvedConnections}
                horizontalConnections={horizontalConnections}
                connectionColor={connectionColor}
                connectionWidth={connectionWidth}
                smartEdgeData={smartEdgeData}
            />

            {/* Render grid nodes */}
            <GridNodes
                nodePositions={nodePositions}
                nodeRadius={nodeRadius}
                healthyColor={healthyColor}
                problematicColor={problematicColor}
                idleColor={idleColor}
                onNodeClick={data?.onNodeClick}
            />
        </g>
    );
}

// Re-export types for convenience
export type { ExpandableEdgeProps, GridNode, GridNodeWithPosition } from "./types";
