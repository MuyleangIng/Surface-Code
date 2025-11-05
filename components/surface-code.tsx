"use client"

import React from "react"
import { QuantumQubit, QubitLegend, QubitType, DEFAULT_COLOR_CONFIG } from "./quantum-qubit"

// Canonical cell types reused everywhere
export type CellType = Extract<QubitType, "data" | "ancilla" | "unused">

export function makeEmptyMap(rows: number, cols: number, t: CellType = "unused") {
    return Array.from({ length: rows }, () => Array<CellType>(cols).fill(t))
}

export function paintDistancePatch(map: CellType[][], top: number, left: number, d: number) {
    for (let r = 0; r < d; r++) {
        for (let c = 0; c < d; c++) {
            const rr = top + r, cc = left + c
            if (rr < 0 || cc < 0 || rr >= map.length || cc >= map[0].length) continue
            map[rr][cc] = ((r + c) & 1) === 0 ? "data" : "ancilla"
        }
    }
}

function Square({ type, size, unusedAsWhite }: { type: CellType; size: number; unusedAsWhite: boolean }) {
    if (type === "unused" && unusedAsWhite) {
        return <div className="rounded-sm border border-neutral-200" style={{ width: size, height: size, background: "#ffffff" }} />
    }
    const colors = DEFAULT_COLOR_CONFIG[type]
    return <div className="rounded-sm" style={{ width: size, height: size, background: colors.fillCircle, outline: `1px solid ${colors.borderCircle}` }} />
}

export function SurfaceCodeGrid({
                                    rows = 9,
                                    cols = 9,
                                    cellSize = 28,
                                    gap = 8,
                                    outerPadding = 16,
                                    glyphScale = 0.86,
                                    className = "",
                                    useGlyph = true,
                                    unusedAsWhite = true,
                                    initialMap,
                                }: {
    rows?: number; cols?: number; cellSize?: number; gap?: number; outerPadding?: number;
    glyphScale?: number; className?: string; useGlyph?: boolean; unusedAsWhite?: boolean;
    initialMap?: (r: number, c: number) => CellType | undefined;
}) {
    const map = makeEmptyMap(rows, cols, "unused")
    if (initialMap) {
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) map[r][c] = initialMap(r, c) ?? map[r][c]
    } else {
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) map[r][c] = "unused"
            else map[r][c] = ((r + c) & 1) === 0 ? "data" : "ancilla"
        }
    }

    return (
        <div
            className={`inline-grid ${className}`}
            style={{
                gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
                gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
                gap,
                background: "#fff",
                padding: outerPadding,
                borderRadius: 12,
                border: "1px solid #e5e7eb",
            }}
        >
            {map.flatMap((row, r) =>
                row.map((t, c) => (
                    <div key={`${r}-${c}`} className="flex items-center justify-center">
                        {useGlyph ? (
                            <div style={{ transform: `scale(${glyphScale})`, transformOrigin: "center" }}>
                                <QuantumQubit type={t} size={cellSize <= 24 ? "sm" : cellSize >= 40 ? "lg" : "md"} label="" />
                            </div>
                        ) : (
                            <Square type={t} size={cellSize} unusedAsWhite={unusedAsWhite} />
                        )}
                    </div>
                ))
            )}
        </div>
    )
}

// ── Auto layout for distance-d patches
export type PatchSpec = {
    x0: number; y0: number; d: number;
    moat?: number; sx?: number; sy?: number; rowOffset?: number; glyphSize?: "sm" | "md" | "lg";
}

function QuantumPatch({ x0, y0, d, moat = 2, sx = 80, sy = 80, rowOffset = 0, glyphSize = "md" }: PatchSpec) {
    const cells: React.ReactNode[] = []
    const total = d + 2 * moat
    for (let r = 0; r < total; r++) {
        for (let c = 0; c < total; c++) {
            const inCore = r >= moat && r < moat + d && c >= moat && c < moat + d
            const rr = r - moat, cc = c - moat
            const type: QubitType = inCore ? (((rr + cc) & 1) === 0 ? "data" : "ancilla") : "unused"
            const x = x0 + c * sx + (r % 2 === 1 ? rowOffset : 0)
            const y = y0 + r * sy
            const z = 10 + r * 100 + c
            cells.push(
                <div key={`${r}-${c}`} className="absolute" style={{ left: `${x}px`, top: `${y}px`, zIndex: z }}>
                    <QuantumQubit type={type} size={glyphSize} />
                </div>
            )
        }
    }
    return <>{cells}</>
}

export function QuantumProcessorAuto({
                                         scale = 1,
                                         label,
                                         patches,
                                         width = 980,
                                         height = 520,
                                     }: {
    scale?: number; label?: string; patches: PatchSpec[]; width?: number; height?: number;
}) {
    return (
        <div className="relative" style={{ width: width * scale, height: height * scale }}>
            <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
                {patches.map((p, i) => <QuantumPatch key={i} {...p} />)}
            </div>
            {label && <div className="absolute -top-3 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">{label}</div>}
        </div>
    )
}

// Nice preset: two distance-5 logical patches
export function QuantumProcessorAutoD5Example() {
    const d = 5, moat = 2, gap = 4, sx = 80, sy = 80
    // width accounts for two patches + gap; adjust to taste
    const width = 980, height = 520
    return (
        <QuantumProcessorAuto
            label="Two logical qubits (d=5)"
            width={width}
            height={height}
            patches={[
                { x0: 100, y0: 60, d, moat, sx, sy },
                { x0: 100 + (d + 2 * moat + gap) * sx, y0: 60, d, moat, sx, sy },
            ]}
        />
    )
}
