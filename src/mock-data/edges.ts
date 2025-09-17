import { type Edge } from "@xyflow/react";

export const mockEdges: Edge[] = [
    {
        id: "edge-1",
        source: "edge-router-1",
        target: "mar-1",
        type: "custom",
        data: {
            status: "healthy"
        }
    },
    {
        id: "edge-2",
        source: "edge-router-1",
        target: "mar-3",
        type: "custom",
        data: {
            status: "problematic"
        }
    },
    {
        id: "edge-3",
        source: "mar-2",
        target: "edge-router-2",
        type: "custom",
        data: {
            status: "healthy"
        }
    },
    {
        id: "edge-4",
        source: "mar-4",
        target: "edge-router-2",
        type: "custom",
        data: {
            status: "idle"
        }
    },
    {
        id: "edge-5",
        source: "mar-1",
        target: "mar-2",
        type: "expandable",
        data: {
            status: "healthy",
            nodeCount: 8 // Smaller network between these nodes
        }
    },
    {
        id: "edge-6",
        source: "mar-3",
        target: "mar-4",
        type: "expandable",
        data: {
            status: "problematic",
            nodeCount: 15 // Larger network between these nodes
        }
    }
];
