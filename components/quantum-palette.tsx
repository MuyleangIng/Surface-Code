"use client"
import { useState } from "react"
import type React from "react"

import { QuantumQubit } from "./quantum-qubit"
import GeometricQubit from "./geometric-qubit"
import BlueSquare from "./blue-square"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Grid3X3, Trash2, Palette, Download, Code } from "lucide-react"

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

interface QuantumPaletteProps {
  qubits: QubitInstance[]
  onDragStart: (
    e: React.DragEvent,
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
  onCreateGrid: () => void
  onClearCanvas: () => void
  onExportImage: () => void
  onToggleCode: () => void
  showCode: boolean
  colors: QubitColors
  onColorChange: (
    type: "ancilla" | "data" | "unused" | "control",
    colorType: "primary" | "secondary" | "accent",
    color: string,
  ) => void
}

export function QuantumPalette({
  qubits,
  onDragStart,
  onCreateGrid,
  onClearCanvas,
  onExportImage,
  onToggleCode,
  showCode,
  colors,
  onColorChange,
}: QuantumPaletteProps) {
  const [showColorPicker, setShowColorPicker] = useState(false)

  return (
    <Card className="p-4 space-y-4">
      <h3 className="font-semibold text-gray-900">Quantum Controls</h3>

      {/* 4 Main Commands */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Commands</h4>
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={onCreateGrid} variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
            <Grid3X3 className="w-3 h-3" />
            Custom Grid
          </Button>
          <Button
            onClick={onClearCanvas}
            variant="outline"
            size="sm"
            className="flex items-center gap-1 bg-transparent"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </Button>
          <Button
            onClick={onExportImage}
            variant="outline"
            size="sm"
            className="flex items-center gap-1 bg-transparent"
          >
            <Download className="w-3 h-3" />
            Export
          </Button>
          <Button onClick={onToggleCode} variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
            <Code className="w-3 h-3" />
            {showCode ? "Hide" : "Code"}
          </Button>
        </div>
      </div>

      {/* Color Customization */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-gray-700">Colors</h4>
          <Button size="sm" variant="ghost" onClick={() => setShowColorPicker(!showColorPicker)} className="p-1">
            <Palette className="w-4 h-4" />
          </Button>
        </div>

        {showColorPicker && (
          <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
            {(["ancilla", "data", "unused", "control"] as const).map((type) => (
              <div key={type} className="space-y-2">
                <div className="text-xs font-medium capitalize text-gray-600">{type} Qubit</div>
                <div className="grid grid-cols-3 gap-2">
                  {(["primary", "secondary", "accent"] as const).map((colorType) => (
                    <div key={colorType} className="space-y-1">
                      <label className="text-xs text-gray-500 capitalize">{colorType}</label>
                      <input
                        type="color"
                        value={colors[type][colorType]}
                        onChange={(e) => onColorChange(type, colorType, e.target.value)}
                        className="w-full h-6 rounded border cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quantum Qubit Palette */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Quantum Qubits</h4>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "ancilla")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <QuantumQubit type="ancilla" size="sm" customColors={colors.ancilla} />
          <div>
            <div className="font-medium text-blue-900 text-sm">Ancilla</div>
            <div className="text-xs text-blue-600">Error correction</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "data")}
          className="flex items-center gap-3 p-3 bg-yellow-50 border-2 border-dashed border-yellow-200 rounded-lg cursor-grab hover:bg-yellow-100 transition-colors"
        >
          <QuantumQubit type="data" size="sm" customColors={colors.data} />
          <div>
            <div className="font-medium text-yellow-900 text-sm">Data</div>
            <div className="text-xs text-yellow-600">Information storage</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "unused")}
          className="flex items-center gap-3 p-3 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg cursor-grab hover:bg-gray-100 transition-colors"
        >
          <QuantumQubit type="unused" size="sm" customColors={colors.unused} />
          <div>
            <div className="font-medium text-gray-900 text-sm">Unused</div>
            <div className="text-xs text-gray-600">Spacing</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "control")}
          className="flex items-center gap-3 p-3 bg-green-50 border-2 border-dashed border-green-200 rounded-lg cursor-grab hover:bg-green-100 transition-colors"
        >
          <QuantumQubit type="control" size="sm" customColors={colors.control} />
          <div>
            <div className="font-medium text-green-900 text-sm">Control</div>
            <div className="text-xs text-green-600">Gate control</div>
          </div>
        </div>
      </div>

      {/* Geometric Components Palette */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Geometric Components</h4>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "rectangle-dark")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <GeometricQubit type="rectangle-dark" size="sm" />
          <div>
            <div className="font-medium text-blue-900 text-sm">Dark Rectangle</div>
            <div className="text-xs text-blue-600">Geometric shape</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "rectangle-light")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <GeometricQubit type="rectangle-light" size="sm" />
          <div>
            <div className="font-medium text-blue-900 text-sm">Light Rectangle</div>
            <div className="text-xs text-blue-600">Geometric shape</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "semicircle-dark")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <GeometricQubit type="semicircle-dark" size="sm" />
          <div>
            <div className="font-medium text-blue-900 text-sm">Dark Semicircle</div>
            <div className="text-xs text-blue-600">Geometric shape</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "semicircle-light")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <GeometricQubit type="semicircle-light" size="sm" />
          <div>
            <div className="font-medium text-blue-900 text-sm">Light Semicircle</div>
            <div className="text-xs text-blue-600">Geometric shape</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "square-dark")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <BlueSquare variant="dark" size={20} />
          <div>
            <div className="font-medium text-blue-900 text-sm">Dark Square</div>
            <div className="text-xs text-blue-600">Resizable shape</div>
          </div>
        </div>

        <div
          draggable
          onDragStart={(e) => onDragStart(e, "square-light")}
          className="flex items-center gap-3 p-3 bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg cursor-grab hover:bg-blue-100 transition-colors"
        >
          <BlueSquare variant="light" size={20} />
          <div>
            <div className="font-medium text-blue-900 text-sm">Light Square</div>
            <div className="text-xs text-blue-600">Resizable shape</div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="pt-4 border-t space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Statistics</h4>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span>Total:</span>
            <Badge variant="secondary" className="text-xs">
              {qubits.length}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span>Quantum:</span>
            <Badge variant="secondary" className="text-xs">
              {
                qubits.filter(
                  (q) => !q.type.includes("rectangle") && !q.type.includes("semicircle") && !q.type.includes("square"),
                ).length
              }
            </Badge>
          </div>
          <div className="flex justify-between">
            <span>Geometric:</span>
            <Badge variant="secondary" className="text-xs">
              {
                qubits.filter(
                  (q) => q.type.includes("rectangle") || q.type.includes("semicircle") || q.type.includes("square"),
                ).length
              }
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  )
}
