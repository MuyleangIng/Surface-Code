"use client"

import { useState } from "react"
import GeometricQubit from "./geometric-qubit"
import BlueRectangle from "./blue-rectangle"
import BlueSemicircle from "./blue-semicircle"

export default function SimpleQuantumPalette() {
  const [selectedType, setSelectedType] = useState<
    "rectangle-dark" | "rectangle-light" | "semicircle-dark" | "semicircle-light"
  >("rectangle-dark")

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Simple Quantum Components</h2>

      {/* Component Palette */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <p className="text-sm font-medium mb-2">Dark Rectangle</p>
          <BlueRectangle shade="dark" size="lg" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium mb-2">Light Rectangle</p>
          <BlueRectangle shade="light" size="lg" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium mb-2">Dark Semicircle</p>
          <BlueSemicircle shade="dark" size="lg" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium mb-2">Light Semicircle</p>
          <BlueSemicircle shade="light" size="lg" />
        </div>
      </div>

      {/* Size Examples */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3">Size Variations</h3>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-xs mb-1">Small</p>
            <GeometricQubit type={selectedType} size="sm" />
          </div>
          <div className="text-center">
            <p className="text-xs mb-1">Medium</p>
            <GeometricQubit type={selectedType} size="md" />
          </div>
          <div className="text-center">
            <p className="text-xs mb-1">Large</p>
            <GeometricQubit type={selectedType} size="lg" />
          </div>
        </div>
      </div>

      {/* Type Selector */}
      <div>
        <h3 className="text-lg font-medium mb-3">Select Type</h3>
        <div className="grid grid-cols-2 gap-2">
          {(["rectangle-dark", "rectangle-light", "semicircle-dark", "semicircle-light"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`p-2 rounded border-2 transition-colors ${
                selectedType === type ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <GeometricQubit type={type} size="md" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
