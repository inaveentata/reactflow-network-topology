import { useState, useEffect } from 'react';
import type { Node, Edge } from '@xyflow/react';
import { applyElkLayout, createHierarchicalLayout } from '../utils/layout';

export const useElkLayout = (initialNodes: Node[], initialEdges: Edge[]) => {
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [edges, setEdges] = useState<Edge[]>(initialEdges);
    const [isLayouting, setIsLayouting] = useState(false);

    // Apply layout only when initial data changes, not when nodes/edges state changes
    useEffect(() => {
        const applyLayout = async () => {
            setIsLayouting(true);
            try {
                const layoutedNodes = await applyElkLayout(initialNodes, initialEdges);
                setNodes(layoutedNodes);
            } catch (error) {
                console.error('Failed to apply ELK layout:', error);
            } finally {
                setIsLayouting(false);
            }
        };

        applyLayout();
    }, [initialNodes, initialEdges]);

    return {
        nodes,
        setNodes,
        edges,
        setEdges,
        isLayouting,
    };
};
