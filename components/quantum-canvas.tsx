"use client"

import type React from "react"
import { QuantumQubit } from "./quantum-qubit"
import GeometricQubit from "./geometric-qubit"
import BlueSquare from "./blue-square"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Copy, MoveUp, MoveDown, ArrowUp, ArrowDown } from "lucide-react"

interface QubitInstance {
  id: string
  type:
    | "ancilla"
    | "data"
    | "unused"
    | "control"
    | "rectangle-dark"
    | "rectangle-light"
    | "semicircle-dark"
    | "semicircle-light"
    | "square-dark"
    | "square-light"
  x: number
  y: number
  size: "sm" | "md" | "lg"
  zIndex: number
  customSize?: number
}

interface QubitColors {
  ancilla: { primary: string; secondary: string; accent: string }
  data: { primary: string; secondary: string; accent: string }
  unused: { primary: string; secondary: string; accent: string }
  control: { primary: string; secondary: string; accent: string }
}

interface AlignmentGuides {
  horizontal: number[]
  vertical: number[]
  spacing: { x1: number; y1: number; x2: number; y2: number; distance: number }[]
}

interface QuantumCanvasProps {
  qubits: QubitInstance[]
  selectedQubit: string | null
  selectedQubits: string[]
  draggedQubit: string | null
  showCode: boolean
  colors: QubitColors
  canvasRef: React.RefObject<HTMLDivElement>
  onDrop: (e: React.DragEvent) => void
  onDragOver: (e: React.DragEvent) => void
  onMouseMove: (e: React.MouseEvent) => void
  onMouseUp: (e: React.MouseEvent) => void
  onMouseDown: (e: React.MouseEvent) => void
  onQubitMouseDown: (e: React.MouseEvent, qubitId: string) => void
  onQubitClick: (qubitId: string, ctrlKey: boolean) => void
  onUpdateQubitType: (
    id: string,
    type:
      | "ancilla"
      | "data"
      | "unused"
      | "control"
      | "rectangle-dark"
      | "rectangle-light"
      | "semicircle-dark"
      | "semicircle-light"
      | "square-dark"
      | "square-light",
  ) => void
  onUpdateQubitSize: (id: string, size: "sm" | "md" | "lg") => void
  onDeleteQubit: (id: string) => void
  onCopyCode: () => void
  generatedCode: string
  onBringToFront: (id: string) => void
  onSendToBack: (id: string) => void
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
  onUpdateCustomSize: (id: string, customSize: number) => void
  isSelecting: boolean
  selectionStart: { x: number; y: number }
  selectionEnd: { x: number; y: number }
  showSelectionRect: boolean
  alignmentGuides?: AlignmentGuides
  showGrid?: boolean
  gridSize?: number
}

export function QuantumCanvas({
  qubits,
  selectedQubit,
  selectedQubits,
  draggedQubit,
  showCode,
  colors,
  canvasRef,
  onDrop,
  onDragOver,
  onMouseMove,
  onMouseUp,
  onMouseDown,
  onQubitMouseDown,
  onQubitClick,
  onUpdateQubitType,
  onUpdateQubitSize,
  onDeleteQubit,
  onCopyCode,
  generatedCode,
  onBringToFront,
  onSendToBack,
  onMoveUp,
  onMoveDown,
  onUpdateCustomSize,
  isSelecting,
  selectionStart,
  selectionEnd,
  showSelectionRect,
  alignmentGuides,
  showGrid = false,
  gridSize = 20,
}: QuantumCanvasProps) {
  const renderQubit = (qubit: QubitInstance) => {
    const isGeometric = qubit.type.includes("rectangle") || qubit.type.includes("semicircle")
    const isSquare = qubit.type.includes("square")

    if (isSquare) {
      return <BlueSquare variant={qubit.type.includes("dark") ? "dark" : "light"} size={qubit.customSize || 40} />
    } else if (isGeometric) {
      return (
        <GeometricQubit
          type={qubit.type as "rectangle-dark" | "rectangle-light" | "semicircle-dark" | "semicircle-light"}
          size={qubit.size}
          customSize={qubit.customSize}
        />
      )
    } else {
      return (
        <QuantumQubit
          type={qubit.type as "ancilla" | "data" | "unused" | "control"}
          size={qubit.size}
          customColors={colors[qubit.type as keyof QubitColors]}
        />
      )
    }
  }

  const selectedQubitData = qubits.find((q) => q.id === selectedQubit)

  // Calculate selection rectangle dimensions for marquee selection
  const selectionRect = {
    left: Math.min(selectionStart.x, selectionEnd.x),
    top: Math.min(selectionStart.y, selectionEnd.y),
    width: Math.abs(selectionEnd.x - selectionStart.x),
    height: Math.abs(selectionEnd.y - selectionStart.y),
  }

  // Added grid pattern generation for background
  const generateGridPattern = () => {
    if (!showGrid) return null

    const gridLines = []
    const canvasWidth = 768 // approximate canvas width
    const canvasHeight = 384 // canvas height

    // Vertical lines
    for (let x = 0; x <= canvasWidth; x += gridSize) {
      gridLines.push(
        <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={canvasHeight} stroke="#e5e7eb" strokeWidth="0.5" opacity="0.5" />,
      )
    }

    // Horizontal lines
    for (let y = 0; y <= canvasHeight; y += gridSize) {
      gridLines.push(
        <line key={`h-${y}`} x1={0} y1={y} x2={canvasWidth} y2={y} stroke="#e5e7eb" strokeWidth="0.5" opacity="0.5" />,
      )
    }

    return (
      <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%" style={{ zIndex: 1 }}>
        {gridLines}
      </svg>
    )
  }

  return (
    <div className="space-y-4">
      {/* Design Canvas */}
      <Card className="p-4">
        <div
          ref={canvasRef}
          className="relative w-full h-96 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden select-none"
          onDrop={onDrop}
          onDragOver={onDragOver}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseUp}
        >
          {/* Added grid background */}
          {generateGridPattern()}

          {qubits.length === 0 && (
            <div
              className="absolute inset-0 flex items-center justify-center text-gray-500 pointer-events-none"
              style={{ zIndex: 2 }}
            >
              <div className="text-center">
                <div className="text-lg font-medium mb-2">Drop qubits here</div>
                <div className="text-sm">Or use "Custom Grid" to start with a template</div>
                <div className="text-xs mt-2 text-gray-400">Click and drag to select multiple qubits</div>
                <div className="text-xs mt-1 text-gray-400">🧲 Snap and ⊞ Grid controls available in toolbar</div>
              </div>
            </div>
          )}

          {/* Added Figma-style alignment guides */}
          {alignmentGuides && (
            <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%" style={{ zIndex: 45 }}>
              {/* Horizontal alignment guides */}
              {alignmentGuides.horizontal.map((y, index) => (
                <line
                  key={`h-guide-${index}`}
                  x1={0}
                  y1={y}
                  x2="100%"
                  y2={y}
                  stroke="#ff3366"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.8"
                  className="animate-pulse"
                />
              ))}

              {/* Vertical alignment guides */}
              {alignmentGuides.vertical.map((x, index) => (
                <line
                  key={`v-guide-${index}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2="100%"
                  stroke="#ff3366"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.8"
                  className="animate-pulse"
                />
              ))}

              {/* Spacing guides with measurements */}
              {alignmentGuides.spacing.map((spacing, index) => (
                <g key={`spacing-${index}`}>
                  <line
                    x1={spacing.x1}
                    y1={spacing.y1}
                    x2={spacing.x2}
                    y2={spacing.y2}
                    stroke="#ff3366"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.7"
                  />
                  <circle cx={spacing.x1} cy={spacing.y1} r="2" fill="#ff3366" opacity="0.8" />
                  <circle cx={spacing.x2} cy={spacing.y2} r="2" fill="#ff3366" opacity="0.8" />
                  <text
                    x={(spacing.x1 + spacing.x2) / 2}
                    y={(spacing.y1 + spacing.y2) / 2 - 5}
                    fill="#ff3366"
                    fontSize="10"
                    textAnchor="middle"
                    className="font-mono"
                  >
                    {Math.round(spacing.distance)}px
                  </text>
                </g>
              ))}
            </svg>
          )}

          {/* Added marquee selection rectangle */}
          {showSelectionRect && (
            <div
              className="absolute border-2 border-blue-500 bg-blue-100 bg-opacity-20 pointer-events-none"
              style={{
                left: selectionRect.left,
                top: selectionRect.top,
                width: selectionRect.width,
                height: selectionRect.height,
                zIndex: 50,
              }}
            />
          )}

          {qubits
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((qubit) => (
              <div
                key={qubit.id}
                className={`absolute cursor-move transition-all duration-200 ${
                  selectedQubits.includes(qubit.id) ? "ring-2 ring-blue-500 ring-offset-2" : ""
                } ${draggedQubit === qubit.id ? "opacity-70 scale-110" : "hover:scale-105"}`}
                style={{
                  left: qubit.x,
                  top: qubit.y,
                  zIndex: Math.max(10, qubit.zIndex + 10), // Ensure qubits are above grid and guides
                  filter: `drop-shadow(0 ${Math.max(2, qubit.zIndex / 3)}px ${Math.max(4, qubit.zIndex / 2)}px rgba(0,0,0,${Math.min(0.4, 0.1 + qubit.zIndex / 50)}))`,
                  opacity: draggedQubit === qubit.id ? 0.7 : Math.max(0.85, 1 - qubit.zIndex / 100),
                  transform: `translateZ(${qubit.zIndex}px) ${selectedQubits.includes(qubit.id) ? "scale(1.02)" : ""}`,
                }}
                onMouseDown={(e) => onQubitMouseDown(e, qubit.id)}
                onClick={(e) => {
                  e.stopPropagation()
                  onQubitClick(qubit.id, e.ctrlKey || e.metaKey)
                }}
              >
                <div
                  className={`transition-all duration-200 ${
                    selectedQubits.includes(qubit.id)
                      ? "bg-blue-100 bg-opacity-30 rounded-lg p-1 border border-blue-300"
                      : ""
                  }`}
                  style={{
                    backgroundColor: selectedQubits.includes(qubit.id) ? "rgba(59, 130, 246, 0.1)" : "transparent",
                  }}
                >
                  {renderQubit(qubit)}
                </div>
              </div>
            ))}
        </div>
      </Card>

      {/* Selected Qubit Controls */}
      {selectedQubit && selectedQubitData && (
        <Card className="p-4">
          <h3 className="font-semibold text-gray-900 mb-3">
            Selected Qubit Controls (Layer: {selectedQubitData.zIndex}){" "}
            {selectedQubits.length > 1 && `- ${selectedQubits.length} selected`}
          </h3>
          <div className="space-y-4">
            {/* Layer Controls */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Layer Controls:</label>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onBringToFront(selectedQubit)}
                  className="flex items-center gap-1 hover:bg-green-50"
                >
                  <ArrowUp className="w-3 h-3" />
                  Front
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onMoveUp(selectedQubit)}
                  className="flex items-center gap-1 hover:bg-blue-50"
                >
                  <MoveUp className="w-3 h-3" />
                  Up
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onMoveDown(selectedQubit)}
                  className="flex items-center gap-1 hover:bg-orange-50"
                >
                  <MoveDown className="w-3 h-3" />
                  Down
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onSendToBack(selectedQubit)}
                  className="flex items-center gap-1 hover:bg-red-50"
                >
                  <ArrowDown className="w-3 h-3" />
                  Back
                </Button>
              </div>
              <div className="text-xs text-gray-500">
                Use Ctrl+C to copy, Ctrl+V to paste, Delete to remove. Click and drag on empty canvas to select multiple
                qubits. Pink guides show alignment and equal spacing.
              </div>
            </div>

            {/* Quantum Types */}
            <div className="flex flex-wrap gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Quantum Types:</label>
                <div className="flex gap-2">
                  {(["ancilla", "data", "unused", "control"] as const).map((type) => (
                    <Button
                      key={type}
                      size="sm"
                      variant={selectedQubitData.type === type ? "default" : "outline"}
                      onClick={() => onUpdateQubitType(selectedQubit, type)}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Geometric Types */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Geometric Types:</label>
                <div className="flex gap-2 flex-wrap">
                  {(
                    [
                      "rectangle-dark",
                      "rectangle-light",
                      "semicircle-dark",
                      "semicircle-light",
                      "square-dark",
                      "square-light",
                    ] as const
                  ).map((type) => (
                    <Button
                      key={type}
                      size="sm"
                      variant={selectedQubitData.type === type ? "default" : "outline"}
                      onClick={() => onUpdateQubitType(selectedQubit, type)}
                      className="text-xs"
                    >
                      {type.replace("-", " ")}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Size:</label>
                <div className="flex gap-2">
                  {(["sm", "md", "lg"] as const).map((size) => (
                    <Button
                      key={size}
                      size="sm"
                      variant={selectedQubitData.size === size ? "default" : "outline"}
                      onClick={() => onUpdateQubitSize(selectedQubit, size)}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom Size (px) */}
              {selectedQubitData.type.includes("square") && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Custom Size (px):</label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    value={selectedQubitData.customSize || 40}
                    onChange={(e) => onUpdateCustomSize(selectedQubit, Number.parseInt(e.target.value) || 40)}
                    className="w-20 px-2 py-1 border rounded text-sm"
                  />
                </div>
              )}

              {/* Delete */}
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onDeleteQubit(selectedQubit)}
                className="flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Code Display */}
      {showCode && (
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Generated Code</h3>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quantum Processor Design</title>
    <style>
        .quantum-canvas {
            position: relative;
            width: 100%;
            height: 384px;
            background-color: #f9fafb;
            border: 2px dashed #d1d5db;
            border-radius: 8px;
        }
        .qubit {
            position: absolute;
            transition: all 0.2s ease;
        }
        .qubit:hover {
            transform: scale(1.05);
        }
        .quantum-qubit {
            width: 40px;
            height: 40px;
            position: relative;
        }
        .quantum-qubit.sm { width: 32px; height: 32px; }
        .quantum-qubit.lg { width: 48px; height: 48px; }
        
        .qubit-rectangle {
            position: absolute;
            width: 60%;
            height: 20%;
            border-radius: 2px;
        }
        .qubit-circle {
            position: absolute;
            width: 50%;
            height: 50%;
            border-radius: 50%;
            top: 25%;
            left: 25%;
        }
        
        .geometric-rectangle {
            width: 40px;
            height: 20px;
            border-radius: 4px;
        }
        .geometric-semicircle {
            width: 40px;
            height: 20px;
            border-radius: 40px 40px 0 0;
        }
        .geometric-square {
            border-radius: 4px;
        }
        
        .ancilla { background-color: ${colors.ancilla.primary}; }
        .data { background-color: ${colors.data.primary}; }
        .unused { background-color: ${colors.unused.primary}; }
        .control { background-color: ${colors.control.primary}; }
        .dark { background-color: #729CF2; }
        .light { background-color: #B2CBF3; }
    </style>
</head>
<body>
    <div class="quantum-canvas">
${qubits
  .sort((a, b) => a.zIndex - b.zIndex)
  .map((qubit) => {
    const isGeometric = qubit.type.includes("rectangle") || qubit.type.includes("semicircle")
    const isSquare = qubit.type.includes("square")

    let elementHTML = ""
    if (isSquare) {
      const variant = qubit.type.includes("dark") ? "dark" : "light"
      const size = qubit.customSize || 40
      elementHTML = `<div class="geometric-square ${variant}" style="width: ${size}px; height: ${size}px;"></div>`
    } else if (isGeometric) {
      const shape = qubit.type.includes("rectangle") ? "rectangle" : "semicircle"
      const variant = qubit.type.includes("dark") ? "dark" : "light"
      elementHTML = `<div class="geometric-${shape} ${variant}"></div>`
    } else {
      const color = colors[qubit.type as keyof QubitColors]
      elementHTML = `<div class="quantum-qubit ${qubit.size}">
            <div class="qubit-rectangle" style="background-color: ${color.primary}; top: 20%; left: 20%; transform: rotate(45deg);"></div>
            <div class="qubit-rectangle" style="background-color: ${color.primary}; top: 20%; left: 20%; transform: rotate(-45deg);"></div>
            <div class="qubit-circle" style="background-color: ${color.secondary};"></div>
            <div class="qubit-circle" style="background-color: transparent; border: 2px solid ${color.accent};"></div>
        </div>`
    }

    return `        <div class="qubit" style="left: ${qubit.x}px; top: ${qubit.y}px; z-index: ${qubit.zIndex}; filter: drop-shadow(0 ${Math.max(2, qubit.zIndex / 3)}px ${Math.max(4, qubit.zIndex / 2)}px rgba(0,0,0,${Math.min(0.4, 0.1 + qubit.zIndex / 50)}));">
            ${elementHTML}
        </div>`
  })
  .join("\n")}
    </div>
</body>
</html>`
                  navigator.clipboard.writeText(htmlCode)
                }}
                className="flex items-center gap-1 bg-transparent"
              >
                <Copy className="w-4 h-4" />
                HTML
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={onCopyCode}
                className="flex items-center gap-2 bg-transparent"
              >
                <Copy className="w-4 h-4" />
                React
              </Button>
            </div>
          </div>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{generatedCode}</code>
          </pre>
        </Card>
      )}
    </div>
  )
}
