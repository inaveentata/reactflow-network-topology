import type { GridNodeWithPosition } from "./types";

interface GridNodesProps {
    nodePositions: GridNodeWithPosition[];
    nodeRadius: number;
    healthyColor: string;
    problematicColor: string;
    idleColor: string;
    onNodeClick?: (node: GridNodeWithPosition) => void;
}

export const GridNodes = ({
    nodePositions,
    nodeRadius,
    healthyColor,
    problematicColor,
    idleColor,
    onNodeClick
}: GridNodesProps) => {
    return (
        <>
            {nodePositions.map((node) => (
                <g key={node.id}>
                    <circle
                        cx={node.x}
                        cy={node.y}
                        r={nodeRadius}
                        stroke="white"
                        strokeWidth={1}
                        fill={
                            node.status === 'healthy' ? healthyColor :
                                node.status === 'problematic' ? problematicColor :
                                    idleColor
                        }
                        style={{
                            cursor: onNodeClick ? 'pointer' : 'default'
                        }}
                        onClick={() => onNodeClick?.(node)}
                    >
                        <title>{`Node ${node.id}: ${node.status}`}</title>
                    </circle>
                </g>
            ))}
        </>
    );
};
