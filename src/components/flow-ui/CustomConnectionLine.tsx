
interface CustomConnectionLineProps {
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
}

export default function CustomConnectionLine({ fromX, fromY, toX, toY }: CustomConnectionLineProps) {
    return (
        <g>
            <path
                fill="none"
                strokeDasharray="5,5"
                stroke="#6B7280"
                strokeWidth={1.5}
                className="animated"
                d={`M${fromX},${fromY} L ${toX},${toY}`}
            />
        </g>
    );
};