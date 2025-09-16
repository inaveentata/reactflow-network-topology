import { type Node } from "@xyflow/react";

export const mockNodes: Node[] = [
    {
        id: "node-1",
        type: "custom",
        position: { x: 100, y: 100 },
        data: {
            label: "EdgeRouter-1",
            ipAddress: "192.20.31.1",
            location: "Sena Bhavan",
            status: "healthy"
        }
    },
    {
        id: "node-2",
        type: "custom",
        position: { x: 300, y: 100 },
        data: {
            label: "MAR-6",
            ipAddress: "192.20.37.5",
            location: "Sena Bhavan",
            status: "problematic"
        }
    },
    {
        id: "node-3",
        type: "custom",
        position: { x: 500, y: 100 },
        data: {
            label: "Switch-1",
            ipAddress: "192.20.40.10",
            location: "Data Center A",
            status: "idle"
        }
    },
    {
        id: "node-4",
        type: "custom",
        position: { x: 100, y: 300 },
        data: {
            label: "Router-2",
            ipAddress: "192.20.45.20",
            location: "Building B",
            status: "healthy"
        }
    },
    {
        id: "node-5",
        type: "custom",
        position: { x: 300, y: 300 },
        data: {
            label: "Gateway-1",
            ipAddress: "192.20.50.1",
            location: "Main Office",
            status: "problematic"
        }
    },
    {
        id: "node-6",
        type: "custom",
        position: { x: 500, y: 300 },
        data: {
            label: "Firewall-1",
            ipAddress: "192.20.55.5",
            location: "Security Zone",
            status: "idle"
        }
    }
];

export const mockEdges = [
    {
        id: "edge-1",
        source: "node-1",
        target: "node-2",
        type: "dotted"
    },
    {
        id: "edge-2",
        source: "node-2",
        target: "node-3",
        type: "dotted"
    },
    {
        id: "edge-3",
        source: "node-1",
        target: "node-4",
        type: "dotted"
    },
    {
        id: "edge-4",
        source: "node-4",
        target: "node-5",
        type: "dotted"
    },
    {
        id: "edge-5",
        source: "node-5",
        target: "node-6",
        type: "dotted"
    }
];
