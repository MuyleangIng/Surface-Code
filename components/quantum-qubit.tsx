"use client"

import React from "react"

// ──────────────────────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────────────────────
export type QubitType = "ancilla" | "data" | "unused" | "control"
export type QubitSize = "sm" | "md" | "lg"

export interface QuantumQubitProps {
    type?: QubitType
    size?: QubitSize
    className?: string
    label?: string
    customColors?: {
        primary: string
        secondary: string
        accent: string
    }
}

// ──────────────────────────────────────────────────────────────────────────────
// Shared Color Map (keeps legend + circuit consistent)
// ──────────────────────────────────────────────────────────────────────────────
export const DEFAULT_COLOR_CONFIG: Record<
    QubitType,
    { rectangles: string; fillCircle: string; borderCircle: string }
> = {
    ancilla: {
        rectangles: "#2248b5",
        fillCircle: "#b5caf4",
        borderCircle: "#3256b6",
    },
    data: {
        rectangles: "#eea62a",
        fillCircle: "#f4d5a6",
        borderCircle: "#d4941a",
    },
    unused: {
        rectangles: "#dadae6",
        fillCircle: "#e5e7eb",
        borderCircle: "#bfc0ce",
    },
    control: {
        rectangles: "#10b981",
        fillCircle: "#a7f3d0",
        borderCircle: "#059669",
    },
}

const SIZE_MULTIPLIER: Record<QubitSize, number> = { sm: 0.7, md: 1, lg: 1.4 }

// Title-cased default labels for legend
export const DEFAULT_LABELS: Record<QubitType, string> = {
    ancilla: "Ancilla",
    data: "Data",
    unused: "Unused",
    control: "Control",
}

// ──────────────────────────────────────────────────────────────────────────────
// QuantumQubit glyph (your exact geometry, unchanged)
// ──────────────────────────────────────────────────────────────────────────────
export function QuantumQubit({
                                 type = "ancilla",
                                 size = "md",
                                 className = "",
                                 customColors,
                                 label,
                             }: QuantumQubitProps) {
    const colors = customColors
        ? {
            rectangles: customColors.primary,
            // fillCircle: customColors.secondary,
            borderCircle: customColors.accent,
        }
        : DEFAULT_COLOR_CONFIG[type]

    const scale = SIZE_MULTIPLIER[size]

    return (
        <div className={`inline-flex flex-col items-center ${className}`} role="img" aria-label={label ?? DEFAULT_LABELS[type]}>
            <div
                className="relative"
                style={{ width: `${36.96 * scale}px`, height: `${34.97 * scale}px` }}
            >
                {/* First Rectangle (thicker + border + radius) */}
                <div
                    style={{
                        background: colors.rectangles,
                        width: `${42.05 * scale}px`,
                        height: `${12 * scale}px`,
                        position: "absolute",
                        left: `${5.41 * scale}px`,
                        top: `${0.99 * scale}px`,
                        transformOrigin: "0 0",
                        transform: "rotate(42.065deg) scale(1.011, 0.989)",
                        border: `${1.5 * scale}px solid ${colors.borderCircle}`,
                        borderRadius: "3px",
                    }}
                />

                {/* Second Rectangle */}
                <div
                    style={{
                        background: colors.rectangles,
                        width: `${42 * scale}px`,
                        height: `${12 * scale}px`,
                        position: "absolute",
                        left: `calc(50% - ${17.47 * scale}px)`,
                        top: `calc(50% - ${-11.89 * scale}px)`,
                        transformOrigin: "0 0",
                        transform: "rotate(-45deg) scale(1.011, 0.989)",
                        border: `${1.5 * scale}px solid ${colors.borderCircle}`,
                        borderRadius: "3px",
                    }}
                />

                {/* Fill Circle */}
                <div
                    style={{
                        background: colors.fillCircle,
                        borderRadius: "50%",
                        width: `${26.28 * scale}px`,
                        height: `${25.72 * scale}px`,
                        position: "absolute",
                        left: `${5.3 * scale}px`,
                        top: `${5.63 * scale}px`,
                    }}
                />

                {/* Border Circle */}

            </div>

            {/* Optional small text label below the glyph */}
            {label && (
                <span className="mt-1 text-[11px] leading-none text-neutral-700 select-none">
          {label}
        </span>
            )}
        </div>
    )
}

// ──────────────────────────────────────────────────────────────────────────────
// Legend components
// ──────────────────────────────────────────────────────────────────────────────
export interface QubitLegendItem {
    type: QubitType
    label?: string
    customColors?: QuantumQubitProps["customColors"]
}

export interface QubitLegendProps {
    items?: QubitLegendItem[]
    size?: QubitSize
    dense?: boolean // compact spacing
    title?: string | null
    className?: string
    wrap?: boolean // allow wrap to next line
}

/**
 * QubitLegend — place this directly under your circuit.
 * Keeps 1:1 color & shape parity with <QuantumQubit/>.
 */
export function QubitLegend({
                                items,
                                size = "sm",
                                dense = false,
                                title = "Legend",
                                className = "",
                                wrap = true,
                            }: QubitLegendProps) {
    const defaultItems: QubitLegendItem[] = [
        { type: "data" },
        { type: "ancilla" },
        { type: "control" },
        { type: "unused" },
    ]
    const list = items ?? defaultItems

    return (
        <div className={`w-full ${className}`}>
            {title && (
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">
                    {title}
                </div>
            )}

            <div
                className={
                    "flex items-center gap-3 sm:gap-4 " + (wrap ? "flex-wrap" : "flex-nowrap overflow-x-auto")
                }
            >
                {list.map(({ type, label, customColors }, idx) => (
                    <LegendPill
                        key={`${type}-${idx}`}
                        type={type}
                        size={size}
                        label={label ?? DEFAULT_LABELS[type]}
                        customColors={customColors}
                        dense={dense}
                    />
                ))}
            </div>
        </div>
    )
}

interface LegendPillProps extends QuantumQubitProps {
    dense?: boolean
}

function LegendPill({ type = "data", size = "sm", label, customColors, dense = false }: LegendPillProps) {
    return (
        <div className={`inline-flex items-center ${dense ? "gap-1.5" : "gap-2"} px-2 py-1 rounded-2xl border border-neutral-200 shadow-sm bg-white`}>
            <QuantumQubit type={type} size={size} customColors={customColors} />
            <span className="text-xs text-neutral-800 whitespace-nowrap select-none">
        {label ?? DEFAULT_LABELS[type]}
      </span>
        </div>
    )
}

// ──────────────────────────────────────────────────────────────────────────────
// Example usage component — circuit area set to 100 × 50
// ──────────────────────────────────────────────────────────────────────────────
export function CircuitWithLegendDemo() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            {/* Replace this with your real circuit canvas */}
            <div className="relative rounded-xl bg-neutral-50 ring-1 ring-neutral-200 flex items-center justify-center"
                 style={{ width: "100px", height: "50px" }}>
                <span className="text-[10px] text-neutral-500">Your circuit (100×50)</span>
            </div>

            {/* Legend directly under the circuit */}
            <div className="mt-3">
                <QubitLegend />
            </div>
        </div>
    )
}


// ──────────────────────────────────────────────────────────────────────────────
// Surface code grid (unused = white), with simple patch painting utilities
// ──────────────────────────────────────────────────────────────────────────────
export type CellType = QubitType // reuse existing types

export interface SurfaceCodeGridProps {
    rows?: number // total rows (<= 100 by default demo)
    cols?: number // total cols
    cellSize?: number // px size of each cell
    gap?: number // grid gap px
    useGlyph?: boolean // draw QuantumQubit glyph instead of flat square
    unusedAsWhite?: boolean // render "unused" cells as plain white
    // Optional preset map: (r,c)=>type. r,c are 0-indexed
    initialMap?: (r: number, c: number) => CellType | undefined
    className?: string
}

// Helpers to paint patches
export function makeEmptyMap(rows: number, cols: number, type: CellType = "unused") {
    return Array.from({ length: rows }, () => Array<CellType>(cols).fill(type))
}

export function paintRect(
    map: CellType[][],
    r0: number,
    c0: number,
    h: number,
    w: number,
    type: CellType
) {
    for (let r = r0; r < r0 + h; r++) {
        for (let c = c0; c < c0 + w; c++) {
            if (r >= 0 && c >= 0 && r < map.length && c < map[0].length) {
                map[r][c] = type
            }
        }
    }
}

export function paintChecker(
    map: CellType[][],
    r0: number,
    c0: number,
    h: number,
    w: number,
    a: CellType = "data",
    b: CellType = "ancilla"
) {
    for (let r = r0; r < r0 + h; r++) {
        for (let c = c0; c < c0 + w; c++) {
            if (r >= 0 && c >= 0 && r < map.length && c < map[0].length) {
                const parity = (r - r0 + c - c0) & 1
                map[r][c] = parity === 0 ? a : b
            }
        }
    }
}

function squareForType(
    type: CellType,
    size: number,
    unusedAsWhite: boolean
): React.ReactElement {
    if (type === "unused" && unusedAsWhite) {
        return (
            <div
                className="rounded-sm border border-neutral-200"
                style={{ width: size, height: size, background: "#ffffff" }}
            />
        )
    }
    const colors = DEFAULT_COLOR_CONFIG[type]
    return (
        <div
            className="rounded-sm"
            style={{ width: size, height: size, background: colors.fillCircle, outline: `1px solid ${colors.borderCircle}` }}
        />
    )
}

export function SurfaceCodeGrid({
                                    rows = 10,
                                    cols = 10,
                                    cellSize = 20,
                                    gap = 2,
                                    useGlyph = false,
                                    unusedAsWhite = true,
                                    initialMap,
                                    className = "",
                                }: SurfaceCodeGridProps) {
    // Build map
    const map = makeEmptyMap(rows, cols, "unused")
    if (initialMap) {
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                map[r][c] = initialMap(r, c) ?? map[r][c]
            }
        }
    }

    return (
        <div
            className={"inline-grid " + className}
            style={{
                gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
                gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
                gap: `${gap}px`,
                background: "#fff",
                padding: gap,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
            }}
        >
            {map.flatMap((row, r) =>
                row.map((t, c) => (
                    <div key={`${r}-${c}`} className="flex items-center justify-center">
                        {useGlyph
                            ? (
                                <QuantumQubit
                                    type={t}
                                    size={cellSize <= 16 ? "sm" : cellSize >= 28 ? "lg" : "md"}
                                    customColors={t === "unused" && unusedAsWhite ? { primary: "#ffffff", secondary: "#ffffff", accent: "#e5e7eb" } : undefined}
                                />
                            )
                            : squareForType(t, cellSize, unusedAsWhite)}
                    </div>
                ))
            )}
        </div>
    )
}

// ──────────────────────────────────────────────────────────────────────────────
// Demo that mirrors the idea in the provided image:
// - Left: big patch (checkerboard data/ancilla) ~5×5
// - Right: two small patches 3×3 each
// - Everything else = unused (white)
// ──────────────────────────────────────────────────────────────────────────────
export function SurfaceCodeDemoLikeImage() {
    const rows = 12
    const cols = 18
    const map = makeEmptyMap(rows, cols, "unused")

    // Left big patch ≈ 6×6 starting at (2,2)
    paintChecker(map, 2, 2, 6, 6, "data", "ancilla")

    // Right top small patch ≈ 4×4 starting at (2, 12)
    paintChecker(map, 2, 12, 4, 4, "data", "ancilla")

    // Right bottom small patch ≈ 4×4 starting at (8, 12)
    paintChecker(map, 8, 12, 4, 4, "data", "ancilla")

    return (
        <div className="space-y-3">
            <SurfaceCodeGrid
                rows={rows}
                cols={cols}
                cellSize={22}
                gap={2}
                unusedAsWhite
                initialMap={(r, c) => map[r][c]}
            />
            <QubitLegend dense />
        </div>
    )
}

// ──────────────────────────────────────────────────────────────────────────────
// Distance‑d patch builders (ancilla = blue, data = yellow, unused = white)
// ──────────────────────────────────────────────────────────────────────────────
function paintDistancePatch(map: CellType[][], top: number, left: number, d: number) {
    // Simple square patch d×d with checkerboard parity: even=data, odd=ancilla
    for (let r = 0; r < d; r++) {
        for (let c = 0; c < d; c++) {
            const rr = top + r
            const cc = left + c
            if (rr < 0 || cc < 0 || rr >= map.length || cc >= map[0].length) continue
            const parity = (r + c) & 1
            map[rr][cc] = parity === 0 ? "data" : "ancilla"
        }
    }
}

// Two logical qubits at distance 5 with a white/gray moat around
export function SurfaceCodeTwoLogicalD5() {
    const d = 5
    const moat = 5 // unused border around each patch
    const gap = 4  // space between two patches (unused)

    // compute grid big enough: two patches + moats + gap
    const rows = moat + d + moat
    const cols = moat + d + gap + d + moat

    const map = makeEmptyMap(rows, cols, "unused")

    // Left patch top-left after moat
    const leftTop = moat
    const leftLeft = moat
    paintDistancePatch(map, leftTop, leftLeft, d)

    // Right patch after gap
    const rightTop = moat
    const rightLeft = moat + d + gap
    paintDistancePatch(map, rightTop, rightLeft, d)

    return (
        <div className="inline-flex flex-col items-start gap-3">
            <SurfaceCodeGrid
                rows={rows}
                cols={cols}
                cellSize={28}
                gap={4}
                unusedAsWhite
                initialMap={(r, c) => map[r][c]}
            />
            <QubitLegend
                items={[
                    { type: "data", label: "Data (yellow)" },
                    { type: "ancilla", label: "Ancilla (blue)" },
                    { type: "unused", label: "Unused (white)" },
                ]}
                dense
            />
        </div>
    )
}

