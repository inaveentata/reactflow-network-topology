import ELK from 'elkjs/lib/elk.bundled.js';
import type { Node, Edge } from '@xyflow/react';

const elk = new ELK();

export interface ElkNode {
    id: string;
    width: number;
    height: number;
    x?: number;
    y?: number;
    children?: ElkNode[];
}

export interface ElkEdge {
    id: string;
    sources: string[];
    targets: string[];
}

export interface ElkGraph {
    id: string;
    layoutOptions?: Record<string, string>;
    children: ElkNode[];
    edges: ElkEdge[];
}

// Convert React Flow nodes to ELK format
export const convertToElkNodes = (nodes: Node[]): ElkNode[] => {
    return nodes.map(node => ({
        id: node.id,
        width: 120, // Approximate width including text
        height: 80,  // Approximate height including text
    }));
};

// Convert React Flow edges to ELK format
export const convertToElkEdges = (edges: Edge[]): ElkEdge[] => {
    return edges.map(edge => ({
        id: edge.id,
        sources: [edge.source],
        targets: [edge.target],
    }));
};

// Create ELK graph configuration
export const createElkGraph = (nodes: Node[], edges: Edge[]): ElkGraph => {
    return {
        id: 'root',
        layoutOptions: {
            'elk.algorithm': 'layered',
            'elk.direction': 'RIGHT',
            'elk.spacing.nodeNode': '50',
            'elk.spacing.edgeNode': '30',
            'elk.layered.spacing.nodeNodeBetweenLayers': '100',
            'elk.layered.spacing.edgeNodeBetweenLayers': '50',
            'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
            'elk.layered.nodePlacement.strategy': 'SIMPLE',
        },
        children: convertToElkNodes(nodes),
        edges: convertToElkEdges(edges),
    };
};

// Apply ELK layout to React Flow nodes
export const applyElkLayout = async (nodes: Node[], edges: Edge[]): Promise<Node[]> => {
    try {
        const elkGraph = createElkGraph(nodes, edges);
        const layoutedGraph = await elk.layout(elkGraph);

        // Update node positions with ELK layout results
        const updatedNodes = nodes.map(node => {
            const elkNode = layoutedGraph.children?.find(child => child.id === node.id);
            if (elkNode && elkNode.x !== undefined && elkNode.y !== undefined) {
                return {
                    ...node,
                    position: {
                        x: elkNode.x,
                        y: elkNode.y,
                    },
                };
            }
            return node;
        });

        return updatedNodes;
    } catch (error) {
        console.error('ELK layout failed:', error);
        return nodes; // Return original nodes if layout fails
    }
};

// Alternative layout for hierarchical network topologies
export const createHierarchicalLayout = (nodes: Node[], edges: Edge[]): ElkGraph => {
    return {
        id: 'root',
        layoutOptions: {
            'elk.algorithm': 'layered',
            'elk.direction': 'RIGHT',
            'elk.spacing.nodeNode': '80',
            'elk.spacing.edgeNode': '40',
            'elk.layered.spacing.nodeNodeBetweenLayers': '120',
            'elk.layered.spacing.edgeNodeBetweenLayers': '60',
            'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
            'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
            'elk.layered.cycleBreaking.strategy': 'GREEDY',
        },
        children: convertToElkNodes(nodes),
        edges: convertToElkEdges(edges),
    };
};
