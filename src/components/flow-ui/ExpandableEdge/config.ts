import { StepEdge } from "@xyflow/react";
import {
    svgDrawOrthogonalStepPath,
    pathfindingAStarNoDiagonal,
} from "../CustomEdges/functions";
import type { SmartEdgeOptions } from "../CustomEdges/SmartEdge";

// SmartEdge configuration for the backbone
export const ExpandableEdgeConfiguration: SmartEdgeOptions = {
    drawEdge: svgDrawOrthogonalStepPath,
    generatePath: pathfindingAStarNoDiagonal,
    fallback: StepEdge,
    gridRatio: 5,
    nodePadding: 5,
};

// Default styling configuration
export const defaultConfig = {
    nodeRadius: 2.55,
    healthyColor: '#10b981',
    problematicColor: '#ef4444',
    idleColor: '#6b7280',
    connectionColor: '#a9a5c0',
    connectionWidth: 1,
    nodeSpacing: 10,
    backboneOffset: 12,
};
