'use client';

import React from 'react';

// A minimal, organic area chart SVG component
// Matches the "Liquid Data" look from the reference

export const BioChart = ({ data, color = "#0891B2" }: { data: number[], color?: string }) => {
    const width = 300;
    const height = 100;
    const max = Math.max(...data) * 1.2;
    const min = Math.min(...data) * 0.8;
    const range = max - min;

    // Generate Path
    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    });

    // Curving (Simple Catmull-Rom or Cubic Bezier smoothing would be ideal, 
    // but for this effect, a simple polyline with heavy CSS blur/stroke style works for the "organic" feel,
    // or we calculate simple control points).

    // Let's do a simple quadratic bezier approximation for smooth liquid curves
    const pathD = points.reduce((acc, point, i, a) => {
        if (i === 0) return `M ${point}`;

        const [cpX, cpY] = a[i - 1].split(',').map(Number);
        const [cX, cY] = point.split(',').map(Number);
        const midX = (cpX + cX) / 2;
        const midY = (cpY + cY) / 2;

        // Use 'S' command for smooth spline
        return `${acc} Q ${cpX},${cpY} ${midX},${midY} T ${cX},${cY}`;
    }, '');

    const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Fill */}
            <path d={areaD} fill="url(#chartGradient)" />

            {/* Stroke */}
            <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Tiny dots on points for "Scientific" precision look */}
            {data.map((val, i) => {
                const x = (i / (data.length - 1)) * width;
                const y = height - ((val - min) / range) * height;
                const isLast = i === data.length - 1;

                if (isLast) {
                    return (
                        <g key={i}>
                            <circle cx={x} cy={y} r="4" fill={color} className="live-beacon" opacity="0.5" />
                            <circle cx={x} cy={y} r="2" fill="white" stroke={color} strokeWidth="1.5" />
                        </g>
                    );
                }

                return (
                    <circle key={i} cx={x} cy={y} r="1.5" fill="white" stroke={color} strokeWidth="1" opacity="0.6" />
                );
            })}
        </svg>
    );
};
