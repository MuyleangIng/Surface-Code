"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { QubitType, DEFAULT_COLOR_CONFIG } from "./quantum-qubit"

// ──────────────────────────────────────────────────────────────────────────────
// Shared Hook for Surface Code Editor Logic
// ──────────────────────────────────────────────────────────────────────────────
interface UseSurfaceCodeEditorParams {
    rows: number
    cols: number
    cellSize: number
    initialBrush: CellType
    initialOffset?: { x: number; y: number }
    showEraseDots?: boolean
}

interface UseSurfaceCodeEditorReturn {
    cells: React.MutableRefObject<Uint8Array>
    brush: CellType
    setBrush: React.Dispatch<React.SetStateAction<CellType>>
    zoom: number
    setZoom: React.Dispatch<React.SetStateAction<number>>
    panning: boolean
    setPanning: React.Dispatch<React.SetStateAction<boolean>>
    offset: { x: number; y: number }
    setOffset: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
    dragging: boolean
    setDragging: React.Dispatch<React.SetStateAction<boolean>>
    selecting: boolean
    setSelecting: React.Dispatch<React.SetStateAction<boolean>>
    dirty: number
    setDirty: React.Dispatch<React.SetStateAction<number>>
    canvasRef: React.RefObject<HTMLCanvasElement>
    draw: () => void
    generateTSX: (cellPx: number, includeErase: boolean) => string
    exportJSON: (includeErase?: boolean) => void
    importJSON: (file: File) => void
    selection: { start: { r: number; c: number }; end: { r: number; c: number } } | null
    copySelection: () => void
    pasteSelection: (clientX: number, clientY: number) => void
    deleteSelection: () => void
    copiedCells: Uint8Array | null
    cellCounts: Record<CellType, number>
    setEraseCount: (count: number) => void
}

const TYPE_INDEX: Record<CellType, number> = { blank: 0, data: 1, ancilla: 2, control: 3, erase: 4, unused: 5 }
const INDEX_TYPE: CellType[] = ["blank", "data", "ancilla", "control", "erase", "unused"]

export type CellType = Extract<QubitType, "blank" | "data" | "ancilla" | "control" | "erase" | "unused">

function useSurfaceCodeEditor({
                                  rows,
                                  cols,
                                  cellSize,
                                  initialBrush,
                                  initialOffset = { x: 20, y: 20 },
                                  showEraseDots = false,
                              }: UseSurfaceCodeEditorParams): UseSurfaceCodeEditorReturn {
    const cells = useRef<Uint8Array>(new Uint8Array(rows * cols)) // Initialized as blank (0)
    const [brush, setBrush] = useState<CellType>(initialBrush)
    const [zoom, setZoom] = useState(1)
    const [panning, setPanning] = useState(false)
    const [offset, setOffset] = useState(initialOffset)
    const [dragging, setDragging] = useState(false)
    const [selecting, setSelecting] = useState(false)
    const [dirty, setDirty] = useState(0)
    const [info, setInfo] = useState<string>("")
    const [selection, setSelection] = useState<{ start: { r: number; c: number }; end: { r: number; c: number } } | null>(null)
    const [copiedCells, setCopiedCells] = useState<Uint8Array | null>(null)
    const [copiedSize, setCopiedSize] = useState<{ rows: number; cols: number } | null>(null)
    const [cellCounts, setCellCounts] = useState<Record<CellType, number>>({
        blank: rows * cols,
        data: 0,
        ancilla: 0,
        control: 0,
        erase: 0,
        unused: 0,
    })
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1

    // Update cell counts whenever the grid changes
    useEffect(() => {
        const counts: Record<CellType, number> = { blank: 0, data: 0, ancilla: 0, control: 0, erase: 0, unused: 0 }
        for (let i = 0; i < cells.current.length; i++) {
            const type = INDEX_TYPE[cells.current[i]]
            counts[type]++
        }
        setCellCounts(counts)
    }, [dirty])

    const draw = useMemo(
        () => () => {
            const canvas = canvasRef.current
            if (!canvas) return
            const ctx = canvas.getContext("2d")!
            const W = canvas.clientWidth
            const H = canvas.clientHeight

            // Handle hi-DPI
            canvas.width = Math.ceil(W * dpr)
            canvas.height = Math.ceil(H * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            // Clear
            ctx.clearRect(0, 0, W, H)
            ctx.fillStyle = "#ffffff"
            ctx.fillRect(0, 0, W, H)

            const sz = cellSize * zoom
            const visCols = Math.ceil(W / sz) + 2
            const visRows = Math.ceil(H / sz) + 2
            const col0 = Math.max(0, Math.floor(-offset.x / sz))
            const row0 = Math.max(0, Math.floor(-offset.y / sz))

            for (let r = row0; r < Math.min(rows, row0 + visRows); r++) {
                for (let c = col0; c < Math.min(cols, col0 + visCols); c++) {
                    const t = INDEX_TYPE[cells.current[r * cols + c]]
                    const x = offset.x + c * sz
                    const y = offset.y + r * sz

                    if (t !== "blank" && (t !== "erase" || showEraseDots)) {
                        const col = DEFAULT_COLOR_CONFIG[t] || { fillCircle: "#ffffff", borderCircle: "#e5e7eb" }
                        ctx.fillStyle = col.fillCircle
                        ctx.strokeStyle = col.borderCircle
                        const cx = x + sz / 2
                        const cy = y + sz / 2
                        const rad = sz * 0.38
                        ctx.beginPath()
                        ctx.arc(cx, cy, rad, 0, Math.PI * 2)
                        ctx.fill()
                        ctx.lineWidth = Math.max(1, sz * 0.06)
                        ctx.stroke()
                    }

                    ctx.strokeStyle = "#e5e7eb"
                    ctx.lineWidth = 1
                    ctx.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(sz), Math.round(sz))
                }
            }

            // Draw selection rectangle
            if (selection) {
                const { start, end } = selection
                const minR = Math.min(start.r, end.r)
                const maxR = Math.max(start.r, end.r)
                const minC = Math.min(start.c, end.c)
                const maxC = Math.max(start.c, end.c)
                const x = offset.x + minC * sz
                const y = offset.y + minR * sz
                const width = (maxC - minC + 1) * sz
                const height = (maxR - minR + 1) * sz
                ctx.strokeStyle = "#000000"
                ctx.lineWidth = 2
                ctx.strokeRect(x, y, width, height)
                ctx.fillStyle = "rgba(0, 0, 255, 0.1)"
                ctx.fillRect(x, y, width, height)
            }
        },
        [cellSize, cols, rows, showEraseDots, selection]
    )

    useEffect(() => {
        draw()
    }, [zoom, offset, dirty, draw])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        let last = { x: 0, y: 0 }

        const getCell = (clientX: number, clientY: number) => {
            const rect = canvas.getBoundingClientRect()
            const x = clientX - rect.left
            const y = clientY - rect.top
            const sz = cellSize * zoom
            const c = Math.floor((x - offset.x) / sz)
            const r = Math.floor((y - offset.y) / sz)
            return { r, c }
        }

        const paintAt = (clientX: number, clientY: number) => {
            const { r, c } = getCell(clientX, clientY)
            if (r < 0 || c < 0 || r >= rows || c >= cols) return
            const idx = r * cols + c
            const val = TYPE_INDEX[brush]
            if (cells.current[idx] !== val) {
                cells.current[idx] = val
                setDirty((d) => d + 1)
            }
        }

        const selectAt = (clientX: number, clientY: number) => {
            const { r, c } = getCell(clientX, clientY)
            if (r < 0 || c < 0 || r >= rows || c >= cols) return
            setSelection((prev) => ({
                start: prev?.start || { r, c },
                end: { r, c },
            }))
            setDirty((d) => d + 1)
        }

        const onPointerDown = (e: PointerEvent) => {
            (e.target as HTMLElement).setPointerCapture(e.pointerId)
            last = { x: e.clientX, y: e.clientY }
            if (e.altKey) {
                setSelecting(true)
                setSelection({ start: getCell(e.clientX, e.clientY), end: getCell(e.clientX, e.clientY) })
            } else if (e.button === 1 || e.buttons === 4 || e.ctrlKey || e.metaKey || e.shiftKey) {
                setPanning(true)
            } else {
                setDragging(true)
                paintAt(e.clientX, e.clientY)
            }
        }

        const onPointerMove = (e: PointerEvent) => {
            if (selecting) {
                selectAt(e.clientX, e.clientY)
            } else if (panning) {
                const dx = e.clientX - last.x
                const dy = e.clientY - last.y
                last = { x: e.clientX, y: e.clientY }
                setOffset((o) => ({ x: o.x + dx, y: o.y + dy }))
            } else if (dragging) {
                paintAt(e.clientX, e.clientY)
            }
        }

        const onPointerUp = () => {
            setDragging(false)
            setPanning(false)
            setSelecting(false)
        }

        const onWheel = (e: WheelEvent) => {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault()
                const rect = canvas.getBoundingClientRect()
                const x = e.clientX - rect.left
                const y = e.clientY - rect.top
                const prevZoom = zoom
                const nextZoom = Math.min(3, Math.max(0.4, zoom * (e.deltaY < 0 ? 1.1 : 0.9)))
                const k = nextZoom / prevZoom
                setOffset((o) => ({ x: x - (x - o.x) * k, y: y - (y - o.y) * k }))
                setZoom(nextZoom)
            }
        }

        canvas.addEventListener("pointerdown", onPointerDown)
        canvas.addEventListener("pointermove", onPointerMove)
        window.addEventListener("pointerup", onPointerUp)
        canvas.addEventListener("wheel", onWheel, { passive: false })
        return () => {
            canvas.removeEventListener("pointerdown", onPointerDown)
            canvas.removeEventListener("pointermove", onPointerMove)
            window.removeEventListener("pointerup", onPointerUp)
            canvas.removeEventListener("wheel", onWheel)
        }
    }, [brush, cellSize, cols, rows, zoom, panning, dragging, selecting])

    const copySelection = () => {
        if (!selection) {
            setInfo("No selection to copy")
            return
        }
        const { start, end } = selection
        const minR = Math.min(start.r, end.r)
        const maxR = Math.max(start.r, end.r)
        const minC = Math.min(start.c, end.c)
        const maxC = Math.max(start.c, end.c)
        const selRows = maxR - minR + 1
        const selCols = maxC - minC + 1
        const copied = new Uint8Array(selRows * selCols)
        for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
                copied[(r - minR) * selCols + (c - minC)] = cells.current[r * cols + c]
            }
        }
        setCopiedCells(copied)
        setCopiedSize({ rows: selRows, cols: selCols })
        setInfo(`Copied ${selRows}x${selCols} cells`)
    }

    const pasteSelection = (clientX: number, clientY: number) => {
        if (!copiedCells || !copiedSize) {
            setInfo("Nothing to paste")
            return
        }
        const { r, c } = getCell(clientX, clientY)
        if (r < 0 || c < 0 || r >= rows || c >= cols) return
        const { rows: selRows, cols: selCols } = copiedSize
        const maxR = Math.min(rows - 1, r + selRows - 1)
        const maxC = Math.min(cols - 1, c + selCols - 1)
        for (let dr = 0; dr <= maxR - r; dr++) {
            for (let dc = 0; dc <= maxC - c; dc++) {
                cells.current[(r + dr) * cols + (c + dc)] = copiedCells[dr * selCols + dc]
            }
        }
        setDirty((d) => d + 1)
        setInfo(`Pasted ${selRows}x${selCols} cells at (${r}, ${c})`)
    }

    const deleteSelection = () => {
        if (selection) {
            const { start, end } = selection
            const minR = Math.min(start.r, end.r)
            const maxR = Math.max(start.r, end.r)
            const minC = Math.min(start.c, end.c)
            const maxC = Math.max(start.c, end.c)
            for (let r = minR; r <= maxR; r++) {
                for (let c = minC; c <= maxC; c++) {
                    cells.current[r * cols + c] = TYPE_INDEX.blank
                }
            }
            setSelection(null)
            setInfo(`Deleted selected ${maxR - minR + 1}x${maxC - minC + 1} cells`)
        } else {
            cells.current.fill(TYPE_INDEX.blank)
            setInfo("Cleared all cells")
        }
        setDirty((d) => d + 1)
    }

    const setEraseCount = (count: number) => {
        if (count < 0 || count > rows * cols) {
            setInfo("Invalid erase count")
            return
        }
        const currentErase = cellCounts.erase
        if (count === currentErase) return

        const indices = Array.from({ length: rows * cols }, (_, i) => i)
        // Shuffle indices for random placement
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            ;[indices[i], indices[j]] = [indices[j], indices[i]]
        }

        if (count > currentErase) {
            // Add more erase cells
            let toAdd = count - currentErase
            for (const idx of indices) {
                if (cells.current[idx] !== TYPE_INDEX.erase && toAdd > 0) {
                    cells.current[idx] = TYPE_INDEX.erase
                    toAdd--
                }
            }
        } else {
            // Remove erase cells, replace with blank
            let toRemove = currentErase - count
            for (const idx of indices) {
                if (cells.current[idx] === TYPE_INDEX.erase && toRemove > 0) {
                    cells.current[idx] = TYPE_INDEX.blank
                    toRemove--
                }
            }
        }
        setDirty((d) => d + 1)
        setInfo(`Set ${count} erase cells`)
    }

    const getCell = (clientX: number, clientY: number) => {
        const rect = canvasRef.current!.getBoundingClientRect()
        const x = clientX - rect.left
        const y = clientY - rect.top
        const sz = cellSize * zoom
        const c = Math.floor((x - offset.x) / sz)
        const r = Math.floor((y - offset.y) / sz)
        return { r, c }
    }

    const generateTSX = (cellPx: number, includeErase: boolean) => {
        const nodes: string[] = []
        let z = 0
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const t = INDEX_TYPE[cells.current[r * cols + c]]
                if (t === "blank" || (!includeErase && t === "erase")) continue
                const left = c * cellPx
                const top = r * cellPx
                nodes.push(
                    `      <div className="absolute" style={{ left: "${left}px", top: "${top}px", zIndex: "${z++}" }}>
        <QuantumQubit type="${t}" size="md" />
      </div>`
                )
            }
        }
        const W = cols * cellPx
        const H = rows * cellPx
        const countsComment = `// Cell counts: ${Object.entries(cellCounts)
            .map(([type, count]) => `${type}: ${count}`)
            .join(", ")}`
        return `import { QuantumQubit } from "./quantum-qubit"

${countsComment}

type Props = { scale?: number; label?: string }

export function GeneratedQuantumLayout({ scale = 1, label }: Props) {
  const W = ${W}, H = ${H}
  return (
    <div className="relative" style={{ width: W * scale, height: H * scale }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: \`scale(\${scale})\` }}>
        ${nodes.join("\n        ")}
      </div>
      {label && <div className="absolute -top-3 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">{label}</div>}
    </div>
  )
}
`
    }

    const exportJSON = (includeErase = false) => {
        const out: { rows: number; cols: number; cells: [number, number, CellType][]; counts: Record<CellType, number> } = {
            rows,
            cols,
            cells: [],
            counts: cellCounts,
        }
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const t = INDEX_TYPE[cells.current[r * cols + c]]
                if (t !== "blank" && (includeErase || t !== "erase")) out.cells.push([r, c, t])
            }
        }
        const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `surface_${cols}x${rows}.json`
        a.click()
        URL.revokeObjectURL(url)
        setInfo(`Exported ${out.cells.length} cells${includeErase ? " (includes erase)" : ""}`)
    }

    const importJSON = (file: File) => {
        file.text().then((text) => {
            try {
                const parsed = JSON.parse(text) as { rows: number; cols: number; cells: [number, number, CellType][] }
                if (!Array.isArray(parsed.cells)) throw new Error("Invalid cells format")
                if (parsed.rows !== rows || parsed.cols !== cols) {
                    setInfo(`JSON grid ${parsed.cols}x${parsed.rows} doesn't match editor ${cols}x${rows}.`)
                    return
                }
                cells.current.fill(TYPE_INDEX.blank)
                for (const [r, c, t] of parsed.cells) {
                    if (r >= 0 && c >= 0 && r < rows && c < cols && TYPE_INDEX[t] !== undefined) {
                        cells.current[r * cols + c] = TYPE_INDEX[t]
                    }
                }
                setDirty((d) => d + 1)
                setInfo(`Imported ${parsed.cells.length} cells`)
            } catch {
                setInfo("Invalid JSON format or structure")
            }
        })
    }

    return {
        cells,
        brush,
        setBrush,
        zoom,
        setZoom,
        panning,
        setPanning,
        offset,
        setOffset,
        dragging,
        setDragging,
        selecting,
        setSelecting,
        dirty,
        setDirty,
        canvasRef,
        draw,
        generateTSX,
        exportJSON,
        importJSON,
        selection,
        copySelection,
        pasteSelection,
        deleteSelection,
        copiedCells,
        cellCounts,
        setEraseCount,
    }
}

// ──────────────────────────────────────────────────────────────────────────────
// Surface Code Editor (original component)
// ──────────────────────────────────────────────────────────────────────────────
export interface SurfaceCodeEditorProps {
    rows?: number
    cols?: number
    cellSize?: number
    grid?: boolean
    startType?: CellType
    className?: string
}

export function SurfaceCodeEditor({
                                      rows = 60,
                                      cols = 100,
                                      cellSize = 18,
                                      grid = true,
                                      startType = "data",
                                      className = "",
                                  }: SurfaceCodeEditorProps) {
    const { brush, setBrush, zoom, setZoom, canvasRef, draw, generateTSX, exportJSON, importJSON, copySelection, pasteSelection, deleteSelection, selection, copiedCells, cellCounts, setEraseCount } = useSurfaceCodeEditor({
        rows,
        cols,
        cellSize,
        initialBrush: startType,
    })
    const [emitCellPx, setEmitCellPx] = useState<number>(30)
    const [generatedCode, setGeneratedCode] = useState<string>("")
    const [info, setInfo] = useState<string>("")
    const [eraseInput, setEraseInput] = useState<string>("0")

    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {/* Toolbar */}
            <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-neutral-500">Brush:</span>
                {(["data", "ancilla", "control", "erase", "blank", "unused"] as CellType[]).map((t) => (
                    <button
                        key={t}
                        onClick={() => setBrush(t)}
                        className={`px-2 py-1 rounded border text-xs ${brush === t ? "border-black" : "border-neutral-300"}`}
                        style={{ background: DEFAULT_COLOR_CONFIG[t]?.fillCircle || "#ffffff" }}
                        title={`Paint ${t}`}
                        aria-label={`Select ${t} brush`}
                    >
                        {t}
                    </button>
                ))}
                <div className="ml-4 flex items-center gap-2 text-xs">
                    <span>Zoom:</span>
                    <input
                        type="range"
                        min={0.5}
                        max={2.5}
                        step={0.01}
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        aria-label="Zoom level"
                    />
                    <span className="w-10 text-right">{zoom.toFixed(2)}×</span>
                </div>
                <div className="ml-4 flex items-center gap-2 text-xs">
                    <span>Emit cell(px):</span>
                    <input
                        type="number"
                        className="w-16 border rounded px-1 py-0.5"
                        value={emitCellPx}
                        onChange={(e) => setEmitCellPx(parseInt(e.target.value || "30"))}
                        aria-label="Cell size in pixels for export"
                    />
                    <button
                        onClick={() => {
                            const code = generateTSX(emitCellPx, false)
                            setGeneratedCode(code)
                            navigator.clipboard?.writeText(code).catch(() => setInfo("Failed to copy to clipboard"))
                        }}
                        className="px-2 py-1 text-xs rounded border border-neutral-300"
                        aria-label="Generate TSX code"
                    >
                        Generate TSX
                    </button>
                </div>
                <button
                    onClick={() => exportJSON(false)}
                    className="ml-2 px-2 py-1 text-xs rounded border border-neutral-300"
                    aria-label="Export grid as JSON"
                >
                    Export JSON
                </button>
                <label className="ml-1 px-2 py-1 text-xs rounded border border-neutral-300 cursor-pointer">
                    Import JSON
                    <input
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (f) importJSON(f)
                        }}
                        aria-label="Import JSON file"
                    />
                </label>
                <button
                    onClick={copySelection}
                    className={`ml-2 px-2 py-1 text-xs rounded border ${selection ? "border-neutral-300" : "border-neutral-200 text-neutral-400"}`}
                    disabled={!selection}
                    aria-label="Copy selected region"
                >
                    Copy Selection
                </button>
                <button
                    onClick={(e) => pasteSelection(e.clientX, e.clientY)}
                    className={`px-2 py-1 text-xs rounded border ${copiedCells ? "border-neutral-300" : "border-neutral-200 text-neutral-400"}`}
                    disabled={!copiedCells}
                    aria-label="Paste copied region"
                >
                    Paste
                </button>
                <button
                    onClick={deleteSelection}
                    className="px-2 py-1 text-xs rounded border border-neutral-300"
                    aria-label="Delete selected or all cells"
                >
                    Delete
                </button>
                <div className="ml-4 flex items-center gap-2 text-xs">
                    <span>Erase count:</span>
                    <input
                        type="number"
                        className="w-16 border rounded px-1 py-0.5"
                        value={eraseInput}
                        onChange={(e) => {
                            setEraseInput(e.target.value)
                            const count = parseInt(e.target.value)
                            if (!isNaN(count)) setEraseCount(count)
                        }}
                        aria-label="Set number of erase cells"
                    />
                </div>
                <span className="ml-4 text-xs text-neutral-500">
                    Counts: {Object.entries(cellCounts).map(([type, count]) => `${type}: ${count}`).join(", ")}
                </span>
                <span className="text-xs text-neutral-500 ml-2">
                    Tip: Alt+Drag to select, Ctrl/⌘+Scroll to zoom, Middle/Shift/⌘ drag to pan.
                </span>
            </div>

            {/* Canvas viewport */}
            <div className="relative w-full h-[70vh] rounded-lg border border-neutral-200 bg-white overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full block" aria-label="Surface code editor canvas" />
            </div>

            {/* Generated code output */}
            {generatedCode && (
                <div className="mt-2">
                    <div className="text-xs text-neutral-500 mb-1">
                        Generated TSX (absolute positions using your &lt;QuantumQubit /&gt;):
                    </div>
                    <textarea
                        className="w-full h-64 text-xs font-mono border border-neutral-200 rounded p-2"
                        value={generatedCode}
                        readOnly
                        aria-label="Generated TSX code"
                    />
                </div>
            )}

            {info && <div className="text-xs text-neutral-500">{info}</div>}
        </div>
    )
}

// ──────────────────────────────────────────────────────────────────────────────
// Fullscreen Surface Code Editor
// ──────────────────────────────────────────────────────────────────────────────
export function SurfaceCodeEditorFullscreen() {
    const rows = 60
    const cols = 100
    const cellSize = 18
    const { cells, brush, setBrush, zoom, setZoom, canvasRef, draw, generateTSX, exportJSON, importJSON, copySelection, pasteSelection, deleteSelection, selection, copiedCells, cellCounts, setEraseCount } = useSurfaceCodeEditor({
        rows,
        cols,
        cellSize,
        initialBrush: "data",
        initialOffset: { x: 40, y: 40 },
        showEraseDots: true,
    })
    const [emitCellPx, setEmitCellPx] = useState<number>(30)
    const [includeErase, setIncludeErase] = useState<boolean>(false)
    const [showEraseDots, setShowEraseDots] = useState<boolean>(true)
    const [grid, setGrid] = useState<boolean>(true)
    const [info, setInfo] = useState<string>("")
    const [eraseInput, setEraseInput] = useState<string>("0")

    useEffect(() => {
        const onResize = () => draw()
        window.addEventListener("resize", onResize)
        return () => window.removeEventListener("resize", onResize)
    }, [draw])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement)?.tagName
            if (tag === "INPUT" || tag === "TEXTAREA") return
            const k = e.key.toLowerCase()
            if (["1", "d"].includes(k)) {
                e.preventDefault()
                setBrush("data")
            } else if (["2", "a"].includes(k)) {
                e.preventDefault()
                setBrush("ancilla")
            } else if (["3", "c"].includes(k)) {
                e.preventDefault()
                setBrush("control")
            } else if (["4", "e"].includes(k)) {
                e.preventDefault()
                setBrush("erase")
            } else if (["5", "b"].includes(k)) {
                e.preventDefault()
                setBrush("blank")
            } else if (["6", "p"].includes(k)) {
                e.preventDefault()
                setBrush("unused")
            }
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [])

    const copyTSX = (include: boolean) => {
        const code = generateTSX(emitCellPx, include)
        navigator.clipboard?.writeText(code).catch(() => setInfo("Failed to copy to clipboard"))
        setInfo(`Copied TSX${include ? " (with erase)" : ""}`)
    }

    const copyJSON = () => {
        const out: { rows: number; cols: number; cells: [number, number, CellType][]; counts: Record<CellType, number> } = {
            rows,
            cols,
            cells: [],
            counts: cellCounts,
        }
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const t = INDEX_TYPE[cells.current[r * cols + c]]
                if (t !== "blank") out.cells.push([r, c, t])
            }
        }
        navigator.clipboard?.writeText(JSON.stringify(out, null, 2)).catch(() => setInfo("Failed to copy to clipboard"))
        setInfo("Copied JSON (includes erase)")
    }

    return (
        <div className="min-h-screen w-full flex flex-col">
            {/* Sticky toolbar */}
            <div className="sticky top-0 z-10 backdrop-blur bg-white/80 border-b border-neutral-200 px-3 py-2 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-neutral-500">Brush:</span>
                {(["data", "ancilla", "control", "erase", "blank", "unused"] as const).map((t) => (
                    <button
                        key={t}
                        onClick={() => setBrush(t)}
                        className={`px-2 py-1 rounded border text-xs ${brush === t ? "border-black" : "border-neutral-300"}`}
                        style={{ background: DEFAULT_COLOR_CONFIG[t]?.fillCircle || "#ffffff" }}
                        aria-label={`Select ${t} brush`}
                    >
                        {t}
                        {t === "data" ? " (1/D)" : t === "ancilla" ? " (2/A)" : t === "control" ? " (3/C)" : t === "erase" ? " (4/E)" : t === "blank" ? " (5/B)" : " (6/P)"}
                    </button>
                ))}
                <div className="ml-2 flex items-center gap-2 text-xs">
                    <span>Zoom</span>
                    <input
                        type="range"
                        min={0.5}
                        max={2.5}
                        step={0.01}
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        aria-label="Zoom level"
                    />
                    <span className="w-10 text-right">{zoom.toFixed(2)}×</span>
                </div>
                <div className="ml-2 flex items-center gap-2 text-xs">
                    <span>Emit cell(px)</span>
                    <input
                        type="number"
                        className="w-16 border rounded px-1 py-0.5"
                        value={emitCellPx}
                        onChange={(e) => setEmitCellPx(parseInt(e.target.value || "30"))}
                        aria-label="Cell size in pixels for export"
                    />
                </div>
                <label className="ml-2 text-xs flex items-center gap-1 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={includeErase}
                        onChange={(e) => setIncludeErase(e.target.checked)}
                        aria-label="Include erase cells in TSX"
                    />
                    include erase in TSX
                </label>
                <label className="text-xs flex items-center gap-1 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={showEraseDots}
                        onChange={(e) => setShowEraseDots(e.target.checked)}
                        aria-label="Show erase dots"
                    />
                    show erase dots
                </label>
                <label className="text-xs flex items-center gap-1 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={grid}
                        onChange={(e) => setGrid(e.target.checked)}
                        aria-label="Show grid"
                    />
                    grid
                </label>
                <button
                    onClick={() => copyTSX(includeErase)}
                    className="ml-2 px-2 py-1 text-xs rounded border border-neutral-300"
                    aria-label="Copy TSX code"
                >
                    Copy TSX
                </button>
                <button
                    onClick={copyJSON}
                    className="px-2 py-1 text-xs rounded border border-neutral-300"
                    aria-label="Copy JSON"
                >
                    Copy JSON
                </button>
                <button
                    onClick={copySelection}
                    className={`px-2 py-1 text-xs rounded border ${selection ? "border-neutral-300" : "border-neutral-200 text-neutral-400"}`}
                    disabled={!selection}
                    aria-label="Copy selected region"
                >
                    Copy Selection
                </button>
                <button
                    onClick={(e) => pasteSelection(e.clientX, e.clientY)}
                    className={`px-2 py-1 text-xs rounded border ${copiedCells ? "border-neutral-300" : "border-neutral-200 text-neutral-400"}`}
                    disabled={!copiedCells}
                    aria-label="Paste copied region"
                >
                    Paste
                </button>
                <button
                    onClick={deleteSelection}
                    className="px-2 py-1 text-xs rounded border border-neutral-300"
                    aria-label="Delete selected or all cells"
                >
                    Delete
                </button>
                <div className="ml-4 flex items-center gap-2 text-xs">
                    <span>Erase count:</span>
                    <input
                        type="number"
                        className="w-16 border rounded px-1 py-0.5"
                        value={eraseInput}
                        onChange={(e) => {
                            setEraseInput(e.target.value)
                            const count = parseInt(e.target.value)
                            if (!isNaN(count)) setEraseCount(count)
                        }}
                        aria-label="Set number of erase cells"
                    />
                </div>
                <span className="ml-4 text-xs text-neutral-500">
                    Counts: {Object.entries(cellCounts).map(([type, count]) => `${type}: ${count}`).join(", ")}
                </span>
                <span className="ml-auto text-xs text-neutral-500">
                    Alt+Drag to select, Ctrl/⌘+Scroll to zoom, Middle/Shift/⌘ drag to pan
                </span>
            </div>

            {/* Canvas fills the rest */}
            <div className="flex-1 relative">
                <canvas ref={canvasRef} className="w-full h-full block" aria-label="Fullscreen surface code editor canvas" />
            </div>

            {info && <div className="px-3 py-2 text-xs text-neutral-500 border-t border-neutral-200">{info}</div>}
        </div>
    )
}

// Example usage (100×60)
export default function SurfaceCodeEditor100x60() {
    return <SurfaceCodeEditor rows={60} cols={100} cellSize={18} className="w-full" />
}