import { type Node } from "@xyflow/react";

export const mockNodes: Node[] = [
    {
        id: "edge-router-1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: {
            label: "EdgeRouter-1",
            ipAddress: "192.20.31.1",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "edge-router-2",
        type: "custom",
        position: { x: 50, y: 200 },
        data: {
            label: "EdgeRouter-2",
            ipAddress: "192.20.31.2",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "mar-1",
        type: "custom",
        position: { x: 200, y: 50 },
        data: {
            label: "MAR-1",
            ipAddress: "192.20.37.1",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "mar-2",
        type: "custom",
        position: { x: 350, y: 50 },
        data: {
            label: "MAR-2",
            ipAddress: "192.20.37.2",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "mar-3",
        type: "custom",
        position: { x: 200, y: 200 },
        data: {
            label: "MAR-3",
            ipAddress: "192.20.37.3",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "mar-4",
        type: "custom",
        position: { x: 350, y: 200 },
        data: {
            label: "MAR-4",
            ipAddress: "192.20.37.4",
            location: "Sena Bhavan",
            status: "healthy"
        }
    }
];

export const mockEdges = [
    {
        id: "edge-1",
        source: "edge-router-1",
        target: "mar-1",
        type: "custom"
    },
    {
        id: "edge-2",
        source: "edge-router-1",
        target: "mar-3",
        type: "custom"
    },
    {
        id: "edge-3",
        source: "mar-2",
        target: "edge-router-2",
        type: "custom"
    },
    {
        id: "edge-4",
        source: "mar-4",
        target: "edge-router-2",
        type: "custom"
    },
    {
        id: "edge-5",
        source: "mar-1",
        target: "mar-2",
        type: "custom"
    },
    {
        id: "edge-6",
        source: "mar-3",
        target: "mar-4",
        type: "custom"
    }
];
