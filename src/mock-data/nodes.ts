import { type Node } from "@xyflow/react";

export const mockNodes: Node[] = [
    {
        id: "edge-router-1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: {
            label: "N-1",
            ipAddress: "192.20.31.1",
            location: "Location 1",
            status: "healthy"
        }
    },
    {
        id: "edge-router-2",
        type: "custom",
        position: { x: 50, y: 200 },
        data: {
            label: "N-2",
            ipAddress: "192.20.31.2",
            location: "Location 2",
            status: "healthy"
        }
    },
    {
        id: "mar-1",
        type: "custom",
        position: { x: 200, y: 50 },
        data: {
            label: "M-1",
            ipAddress: "192.20.37.1",
            location: "Location 1",
            status: "healthy"
        }
    },
    {
        id: "mar-2",
        type: "custom",
        position: { x: 350, y: 50 },
        data: {
            label: "M-2",
            ipAddress: "192.20.37.2",
            location: "Location 2",
            status: "healthy"
        }
    },
    {
        id: "mar-3",
        type: "custom",
        position: { x: 200, y: 200 },
        data: {
            label: "M-3",
            ipAddress: "192.20.37.3",
            location: "Location 3",
            status: "problematic"
        }
    },
    {
        id: "mar-4",
        type: "custom",
        position: { x: 350, y: 200 },
        data: {
            label: "M-4",
            ipAddress: "192.20.37.4",
            location: "Location 4",
            status: "idle"
        }
    }
];
