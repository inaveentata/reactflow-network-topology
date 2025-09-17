import type { GetSmartEdgeReturn } from "../CustomEdges/getSmartEdge";
import type { ConnectionPath, HorizontalConnection } from "./types";

interface ConnectionsProps {
    curvedConnections: ConnectionPath[];
    horizontalConnections: HorizontalConnection[];
    connectionColor: string;
    connectionWidth: number;
    smartEdgeData: GetSmartEdgeReturn & { backboneStartX: number; backboneEndX: number; };
}

export const Connections = ({
    curvedConnections,
    horizontalConnections,
    connectionColor,
    connectionWidth,
    smartEdgeData
}: ConnectionsProps) => {
    return (
        <>
            {/* Render curved connections from backbone to nodes */}
            {curvedConnections.map((connection) => (
                <path
                    key={connection.id}
                    d={connection.pathData}
                    stroke={`url(#${connection.gradientId})`}
                    strokeWidth={connectionWidth}
                    fill="none"
                />
            ))}

            {/* Render horizontal connections between adjacent nodes */}
            {horizontalConnections.map((connection) => (
                <line
                    key={connection.id}
                    x1={connection.x1}
                    y1={connection.y1}
                    x2={connection.x2}
                    y2={connection.y2}
                    stroke={connectionColor}
                    strokeWidth={connectionWidth}
                    fill="none"
                />
            ))}

            {/* Gradient definitions */}
            <defs>
                {curvedConnections.map((connection) => (
                    <linearGradient
                        key={connection.gradientId}
                        id={connection.gradientId}
                        x1={smartEdgeData.edgeCenterX - 50}
                        y1={smartEdgeData.edgeCenterY}
                        x2={smartEdgeData.edgeCenterX + 50}
                        y2={smartEdgeData.edgeCenterY}
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop
                            offset={0.3}
                            stopColor={connectionColor}
                            stopOpacity={1}
                        />
                        <stop
                            offset={0.7}
                            stopColor={connectionColor}
                            stopOpacity={0.8}
                        />
                    </linearGradient>
                ))}
            </defs>
        </>
    );
};
