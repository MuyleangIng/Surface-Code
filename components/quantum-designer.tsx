"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import html2canvas from "html2canvas"
import { QuantumPalette } from "./quantum-palette"
import { QuantumCanvas } from "./quantum-canvas"
import { LayerPanel } from "./layer-panel"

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
  visible?: boolean
  groupId?: string
}

interface QubitColors {
  ancilla: { primary: string; secondary: string; accent: string }
  data: { primary: string; secondary: string; accent: string }
  unused: { primary: string; secondary: string; accent: string }
  control: { primary: string; secondary: string; accent: string }
}

interface QubitGroup {
  id: string
  name: string
  qubitIds: string[]
  collapsed: boolean
  visible: boolean
}

export function QuantumDesigner() {
  const [qubits, setQubits] = useState<QubitInstance[]>([])
  const [groups, setGroups] = useState<QubitGroup[]>([])
  const [selectedQubits, setSelectedQubits] = useState<string[]>([])
  const [selectedQubit, setSelectedQubit] = useState<string | null>(null)
  const [draggedType, setDraggedType] = useState<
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
    | null
  >(null)
  const [draggedQubit, setDraggedQubit] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({
    x: 0,
    y: 0,
    initialPositions: [] as { id: string; x: number; y: number }[],
  })
  const [showCode, setShowCode] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const [nextId, setNextId] = useState(1)
  const [customGridSize, setCustomGridSize] = useState({ rows: 7, cols: 7 })
  const [showGridInput, setShowGridInput] = useState(false)
  const [clipboard, setClipboard] = useState<QubitInstance[]>([])
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [savedDesigns, setSavedDesigns] = useState<any[]>([])

  const [isSelecting, setIsSelecting] = useState(false)
  const [selectionStart, setSelectionStart] = useState({ x: 0, y: 0 })
  const [selectionEnd, setSelectionEnd] = useState({ x: 0, y: 0 })
  const [showSelectionRect, setShowSelectionRect] = useState(false)

  const [colors, setColors] = useState<QubitColors>({
    ancilla: { primary: "#2248b5", secondary: "#b5caf4", accent: "#3256b6" },
    data: { primary: "#eea62a", secondary: "#f4d07a", accent: "#d4941a" },
    unused: { primary: "#9ca3af", secondary: "#d1d5db", accent: "#6b7280" },
    control: { primary: "#10b981", secondary: "#a7f3d0", accent: "#059669" },
  })

  const [alignmentGuides, setAlignmentGuides] = useState<{
    horizontal: number[]
    vertical: number[]
    spacing: { x1: number; y1: number; x2: number; y2: number; distance: number }[]
  }>({
    horizontal: [],
    vertical: [],
    spacing: [],
  })
  const [snapEnabled, setSnapEnabled] = useState(true)
  const [gridSize, setGridSize] = useState(20)
  const [showGrid, setShowGrid] = useState(false)

  const handleColorChange = (
    type: "ancilla" | "data" | "unused" | "control",
    colorType: "primary" | "secondary" | "accent",
    color: string,
  ) => {
    setColors((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [colorType]: color,
      },
    }))
  }

  const addQubit = useCallback(
    (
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
      x: number,
      y: number,
    ) => {
      const newQubit: QubitInstance = {
        id: `qubit-${nextId}`,
        type,
        x,
        y,
        size: "md",
        zIndex: qubits.length,
        customSize: type.includes("square") ? 40 : undefined,
        visible: true,
      }
      setQubits((prev) => [...prev, newQubit])
      setNextId((prev) => prev + 1)
    },
    [nextId, qubits.length],
  )

  const handleDragStart = (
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
  ) => {
    e.dataTransfer.setData("text/plain", type)
    setDraggedType(type)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (!canvasRef.current) return

    const draggedData = e.dataTransfer.getData("text/plain") as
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

    if (!draggedData) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    addQubit(draggedData, x, y)
    setDraggedType(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const deleteQubit = (id: string) => {
    setQubits((prev) => prev.filter((q) => q.id !== id))
    setSelectedQubit(null)
    setSelectedQubits((prev) => prev.filter((qubitId) => qubitId !== id))
  }

  const updateQubitType = (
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
  ) => {
    setQubits((prev) => prev.map((q) => (q.id === id ? { ...q, type } : q)))
  }

  const updateQubitSize = (id: string, size: "sm" | "md" | "lg") => {
    setQubits((prev) => prev.map((q) => (q.id === id ? { ...q, size } : q)))
  }

  const clearCanvas = () => {
    setQubits([])
    setSelectedQubit(null)
    setSelectedQubits([])
    setGroups([])
  }

  const generateHTMLCode = () => {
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
        /* Quantum Qubit Styles */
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
        
        /* Geometric Shapes */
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
        
        /* Colors */
        .ancilla { background-color: #2248b5; }
        .data { background-color: #eea62a; }
        .unused { background-color: #9ca3af; }
        .control { background-color: #10b981; }
        .dark { background-color: #729CF2; }
        .light { background-color: #B2CBF3; }
    </style>
</head>
<body>
    <div class="quantum-canvas">
${qubits
  .filter((q) => q.visible !== false)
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

    return `        <div class="qubit" style="left: ${qubit.x}px; top: ${qubit.y}px; z-index: ${qubit.zIndex}; filter: drop-shadow(0 ${Math.max(1, qubit.zIndex / 5)}px ${Math.max(2, qubit.zIndex / 3)}px rgba(0,0,0,0.2));">
            ${elementHTML}
        </div>`
  })
  .join("\n")}
    </div>
</body>
</html>`
    return htmlCode
  }

  const generateCode = () => {
    const sortedQubits = qubits.filter((q) => q.visible !== false).sort((a, b) => a.zIndex - b.zIndex)
    return `import { QuantumQubit } from "./quantum-qubit"
import GeometricQubit from "./geometric-qubit"
import BlueSquare from "./blue-square"

export function CustomQuantumLayout() {
  return (
    <div className="relative w-full h-96 bg-gray-50 border-2 border-dashed border-gray-300">
${sortedQubits
  .map((qubit) => {
    const isSquare = qubit.type.includes("square")
    const isGeometric = qubit.type.includes("rectangle") || qubit.type.includes("semicircle")

    return `      <div className="absolute" style={{ left: "${qubit.x}px", top: "${qubit.y}px", zIndex: "${qubit.zIndex}" }}>
        ${
          isSquare
            ? `<BlueSquare variant="${qubit.type.includes("dark") ? "dark" : "light"}" size={${qubit.customSize || 40}} />`
            : isGeometric
              ? `<GeometricQubit type="${qubit.type}" size="${qubit.size}" />`
              : `<QuantumQubit type="${qubit.type}" size="${qubit.size}" />`
        }
      </div>`
  })
  .join("\n")}
    </div>
  )
}`
  }

  const exportAsImage = async () => {
    if (!canvasRef.current) return

    try {
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: "#f9fafb",
        scale: 2,
        useCORS: true,
      })

      const link = document.createElement("a")
      link.download = "quantum-processor-design.png"
      link.href = canvas.toDataURL()
      link.click()
    } catch (error) {
      console.error("Error exporting image:", error)
    }
  }

  const createGrid = () => {
    clearCanvas()
    const { rows, cols } = customGridSize
    const spacing = 60
    const startX = 50
    const startY = 50

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let type: "ancilla" | "data" | "unused" | "control" = "unused"

        if (rows === 7 && cols === 7) {
          if (row === 1 || row === 3 || row === 5) {
            if (col >= 0 && col < 5) {
              type = "data"
            }
          } else if (row === 0 || row === 2 || row === 4 || row === 6) {
            if (
              (row === 0 && (col === 2 || col === 4)) ||
              (row === 2 && col >= 0 && col < 6) ||
              (row === 4 && col >= 1 && col < 6) ||
              (row === 6 && (col === 1 || col === 3))
            ) {
              type = "ancilla"
            }
          }
        } else {
          if ((row + col) % 3 === 0) type = "data"
          else if ((row + col) % 3 === 1) type = "ancilla"
        }

        addQubit(type, startX + col * spacing, startY + row * spacing)
      }
    }
    setShowGridInput(false)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(generateCode())
  }

  const moveQubit = (id: string, x: number, y: number) => {
    setQubits((prev) => prev.map((q) => (q.id === id ? { ...q, x, y } : q)))
  }

  const moveGroup = (groupId: string, deltaX: number, deltaY: number) => {
    setQubits((prev) =>
      prev.map((q) =>
        q.groupId === groupId ? { ...q, x: Math.max(0, q.x + deltaX), y: Math.max(0, q.y + deltaY) } : q,
      ),
    )
  }

  const handleQubitMouseDown = (e: React.MouseEvent, qubitId: string) => {
    e.preventDefault()
    const qubit = qubits.find((q) => q.id === qubitId)
    if (!qubit || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const offsetX = e.clientX - rect.left - qubit.x
    const offsetY = e.clientY - rect.top - qubit.y

    setDraggedQubit(qubitId)
    setDragOffset({ x: offsetX, y: offsetY })
    setSelectedQubit(qubitId)
    setSelectedQubits([qubitId])

    if (qubit.groupId) {
      const groupQubits = qubits.filter((q) => q.groupId === qubit.groupId)
      setDragOffset({
        x: offsetX,
        y: offsetY,
        // Store initial positions of all group members
        initialPositions: groupQubits.map((q) => ({ id: q.id, x: q.x, y: q.y })),
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggedQubit || !canvasRef.current) return

    const draggedQubitData = qubits.find((q) => q.id === draggedQubit)
    if (!draggedQubitData) return

    const rect = canvasRef.current.getBoundingClientRect()
    let newX = Math.max(0, Math.min(rect.width - 40, e.clientX - rect.left - dragOffset.x))
    let newY = Math.max(0, Math.min(rect.height - 40, e.clientY - rect.top - dragOffset.y))

    // Create temporary qubit for guide calculation
    const tempQubit = { ...draggedQubitData, x: newX, y: newY }
    const otherQubits = qubits.filter((q) => q.id !== draggedQubit)

    // Find alignment guides
    const guides = findAlignmentGuides(tempQubit, otherQubits)
    setAlignmentGuides(guides)

    // Snap to guides if enabled
    if (snapEnabled) {
      const snapped = snapToGuides(newX, newY, guides)
      newX = snapped.x
      newY = snapped.y

      // Snap to grid
      if (showGrid) {
        newX = snapToGrid(newX, gridSize)
        newY = snapToGrid(newY, gridSize)
      }
    }

    if (draggedQubitData.groupId) {
      const deltaX = newX - draggedQubitData.x
      const deltaY = newY - draggedQubitData.y

      setQubits((prev) =>
        prev.map((q) => {
          if (q.groupId === draggedQubitData.groupId) {
            const newQubitX = Math.max(0, Math.min(rect.width - 40, q.x + deltaX))
            const newQubitY = Math.max(0, Math.min(rect.height - 40, q.y + deltaY))
            return { ...q, x: newQubitX, y: newQubitY }
          }
          return q
        }),
      )
    } else {
      moveQubit(draggedQubit, newX, newY)
    }
  }

  const snapToGrid = (value: number, gridSize: number) => {
    return Math.round(value / gridSize) * gridSize
  }

  const findAlignmentGuides = (draggedQubit: QubitInstance, otherQubits: QubitInstance[]) => {
    const guides = {
      horizontal: [] as number[],
      vertical: [] as number[],
      spacing: [] as { x1: number; y1: number; x2: number; y2: number; distance: number }[],
    }

    const tolerance = 5 // pixels
    const draggedCenter = {
      x: draggedQubit.x + 20, // assuming 40px width, center is +20
      y: draggedQubit.y + 20,
    }

    otherQubits.forEach((qubit) => {
      if (qubit.id === draggedQubit.id || qubit.visible === false) return

      const qubitCenter = {
        x: qubit.x + 20,
        y: qubit.y + 20,
      }

      // Horizontal alignment (same Y)
      if (Math.abs(draggedCenter.y - qubitCenter.y) < tolerance) {
        guides.horizontal.push(qubitCenter.y)
      }

      // Vertical alignment (same X)
      if (Math.abs(draggedCenter.x - qubitCenter.x) < tolerance) {
        guides.vertical.push(qubitCenter.x)
      }

      // Edge alignment
      if (Math.abs(draggedQubit.y - qubit.y) < tolerance) {
        guides.horizontal.push(qubit.y)
      }
      if (Math.abs(draggedQubit.x - qubit.x) < tolerance) {
        guides.vertical.push(qubit.x)
      }

      // Spacing guides - find equal distances
      otherQubits.forEach((thirdQubit) => {
        if (thirdQubit.id === qubit.id || thirdQubit.id === draggedQubit.id || thirdQubit.visible === false) return

        const distance1 = Math.abs(draggedCenter.x - qubitCenter.x)
        const distance2 = Math.abs(qubitCenter.x - (thirdQubit.x + 20))

        if (Math.abs(distance1 - distance2) < tolerance && distance1 > 10) {
          guides.spacing.push({
            x1: Math.min(draggedCenter.x, qubitCenter.x, thirdQubit.x + 20),
            y1: draggedCenter.y,
            x2: Math.max(draggedCenter.x, qubitCenter.x, thirdQubit.x + 20),
            y2: draggedCenter.y,
            distance: distance1,
          })
        }

        const vDistance1 = Math.abs(draggedCenter.y - qubitCenter.y)
        const vDistance2 = Math.abs(qubitCenter.y - (thirdQubit.y + 20))

        if (Math.abs(vDistance1 - vDistance2) < tolerance && vDistance1 > 10) {
          guides.spacing.push({
            x1: draggedCenter.x,
            y1: Math.min(draggedCenter.y, qubitCenter.y, thirdQubit.y + 20),
            x2: draggedCenter.x,
            y2: Math.max(draggedCenter.y, qubitCenter.y, thirdQubit.y + 20),
            distance: vDistance1,
          })
        }
      })
    })

    return guides
  }

  const snapToGuides = (x: number, y: number, guides: typeof alignmentGuides) => {
    let snappedX = x
    let snappedY = y
    const tolerance = 5

    // Snap to vertical guides
    guides.vertical.forEach((guideX) => {
      if (Math.abs(x - guideX) < tolerance) {
        snappedX = guideX
      }
      if (Math.abs(x + 20 - guideX) < tolerance) {
        // center snap
        snappedX = guideX - 20
      }
    })

    // Snap to horizontal guides
    guides.horizontal.forEach((guideY) => {
      if (Math.abs(y - guideY) < tolerance) {
        snappedY = guideY
      }
      if (Math.abs(y + 20 - guideY) < tolerance) {
        // center snap
        snappedY = guideY - 20
      }
    })

    return { x: snappedX, y: snappedY }
  }

  const handleMouseUp = () => {
    setDraggedQubit(null)
    setDragOffset({ x: 0, y: 0, initialPositions: [] })
    setAlignmentGuides({ horizontal: [], vertical: [], spacing: [] })
  }

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    // Only start selection if clicking on empty canvas (not on a qubit)
    if (e.target === canvasRef.current) {
      e.preventDefault()
      const rect = canvasRef.current!.getBoundingClientRect()
      const startX = e.clientX - rect.left
      const startY = e.clientY - rect.top

      setIsSelecting(true)
      setSelectionStart({ x: startX, y: startY })
      setSelectionEnd({ x: startX, y: startY })
      setShowSelectionRect(true)

      // Clear current selection if not holding Ctrl
      if (!e.ctrlKey && !e.metaKey) {
        setSelectedQubits([])
        setSelectedQubit(null)
      }
    }
  }

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isSelecting && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect()
      const currentX = e.clientX - rect.left
      const currentY = e.clientY - rect.top

      setSelectionEnd({ x: currentX, y: currentY })

      // Find qubits within selection rectangle
      const selectionRect = {
        left: Math.min(selectionStart.x, currentX),
        top: Math.min(selectionStart.y, currentY),
        right: Math.max(selectionStart.x, currentX),
        bottom: Math.max(selectionStart.y, currentY),
      }

      const qubitsInSelection = qubits.filter((qubit) => {
        const qubitSize = qubit.size === "sm" ? 32 : qubit.size === "lg" ? 48 : 40
        return (
          qubit.x + qubitSize > selectionRect.left &&
          qubit.x < selectionRect.right &&
          qubit.y + qubitSize > selectionRect.top &&
          qubit.y < selectionRect.bottom &&
          qubit.visible !== false
        )
      })

      setSelectedQubits(qubitsInSelection.map((q) => q.id))
    } else if (draggedQubit) {
      // ... existing drag logic ...
      handleMouseMove(e)
    }
  }

  const handleCanvasMouseUp = (e: React.MouseEvent) => {
    if (isSelecting) {
      setIsSelecting(false)
      setShowSelectionRect(false)

      // Set the first selected qubit as the primary selection
      if (selectedQubits.length > 0) {
        setSelectedQubit(selectedQubits[0])
      }
    } else {
      handleMouseUp()
    }
  }

  const createGroup = () => {
    // Implementation for createGroup
  }

  const saveDesign = (name: string) => {
    // Implementation for saveDesign
  }

  const loadDesign = (design: any) => {
    // Implementation for loadDesign
  }

  const deleteDesign = (id: string) => {
    // Implementation for deleteDesign
  }

  const handleQubitClick = (qubitId: string) => {
    // Implementation for handleQubitClick
  }

  const bringToFront = (qubitId: string) => {
    // Implementation for bringToFront
  }

  const sendToBack = (qubitId: string) => {
    // Implementation for sendToBack
  }

  const moveUp = (qubitId: string) => {
    // Implementation for moveUp
  }

  const moveDown = (qubitId: string) => {
    // Implementation for moveDown
  }

  const updateQubitCustomSize = (qubitId: string, size: number) => {
    // Implementation for updateQubitCustomSize
  }

  const toggleQubitVisibility = (qubitId: string) => {
    // Implementation for toggleQubitVisibility
  }

  const reorderLayers = (qubitId: string, direction: "up" | "down") => {
    // Implementation for reorderLayers
  }

  const ungroupQubits = (groupId: string) => {
    // Implementation for ungroupQubits
  }

  const toggleGroupVisibility = (groupId: string) => {
    // Implementation for toggleGroupVisibility
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0
      const ctrlKey = isMac ? e.metaKey : e.ctrlKey

      if (ctrlKey && e.key === "c" && selectedQubit) {
        e.preventDefault()
        const qubit = qubits.find((q) => q.id === selectedQubit)
        if (qubit) {
          setClipboard([{ ...qubit, id: `qubit-${nextId}` }])
        }
      }

      if (ctrlKey && e.key === "v" && clipboard.length > 0) {
        e.preventDefault()
        clipboard.forEach((qubit) => {
          addQubit(qubit.type, qubit.x + 20, qubit.y + 20)
        })
      }

      if (e.key === "Delete" && selectedQubit) {
        e.preventDefault()
        deleteQubit(selectedQubit)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedQubit, qubits, clipboard, nextId, addQubit])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("quantumDesigns") || "[]")
    setSavedDesigns(saved)
  }, [])

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Professional Quantum Designer</h1>
        <p className="text-gray-600">Advanced quantum processor design tool with Figma-style alignment guides</p>
      </div>

      <div className="bg-white rounded-lg border shadow-sm p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowSaveDialog(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            💾 Save Design
          </button>

          <button
            onClick={createGroup}
            disabled={selectedQubits.length < 2}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 transition-colors"
          >
            🗂️ Group Selected ({selectedQubits.length})
          </button>

          <button
            onClick={() => setShowGridInput(true)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            ⊞ Custom Grid
          </button>

          <button
            onClick={clearCanvas}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            🗑️ Clear All
          </button>

          <button
            onClick={exportAsImage}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            📸 Export PNG
          </button>

          <div className="flex items-center gap-2 border-l pl-3">
            <button
              onClick={() => setSnapEnabled(!snapEnabled)}
              className={`px-3 py-2 rounded-lg transition-colors ${
                snapEnabled
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-600 border border-gray-300"
              }`}
            >
              🧲 Snap {snapEnabled ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`px-3 py-2 rounded-lg transition-colors ${
                showGrid
                  ? "bg-purple-100 text-purple-700 border border-purple-300"
                  : "bg-gray-100 text-gray-600 border border-gray-300"
              }`}
            >
              ⊞ Grid {showGrid ? "ON" : "OFF"}
            </button>

            <select
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
              className="px-2 py-1 border rounded text-sm"
            >
              <option value={10}>10px</option>
              <option value={20}>20px</option>
              <option value={25}>25px</option>
              <option value={50}>50px</option>
            </select>
          </div>
        </div>
      </div>

      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Save Design</h3>
            <input
              type="text"
              placeholder="Design name..."
              className="w-full px-3 py-2 border rounded-lg mb-4"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  saveDesign((e.target as HTMLInputElement).value)
                }
              }}
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Design name..."]') as HTMLInputElement
                  saveDesign(input.value || `Design ${Date.now()}`)
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {savedDesigns.length > 0 && (
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="font-semibold mb-3">📁 Saved Designs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {savedDesigns.map((design) => (
              <div key={design.id} className="border rounded-lg p-3 hover:bg-gray-50">
                <div className="font-medium">{design.name}</div>
                <div className="text-sm text-gray-500">{new Date(design.timestamp).toLocaleDateString()}</div>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => loadDesign(design)}
                    className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => deleteDesign(design.id)}
                    className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showGridInput && (
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <h3 className="font-semibold mb-3">Custom Grid Size</h3>
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Rows</label>
              <input
                type="number"
                min="1"
                max="20"
                value={customGridSize.rows}
                onChange={(e) => setCustomGridSize((prev) => ({ ...prev, rows: Number.parseInt(e.target.value) || 1 }))}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Columns</label>
              <input
                type="number"
                min="1"
                max="20"
                value={customGridSize.cols}
                onChange={(e) => setCustomGridSize((prev) => ({ ...prev, cols: Number.parseInt(e.target.value) || 1 }))}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={createGrid} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Generate
              </button>
              <button
                onClick={() => setShowGridInput(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <QuantumPalette
          qubits={qubits}
          onDragStart={handleDragStart}
          onCreateGrid={() => setShowGridInput(true)}
          onClearCanvas={clearCanvas}
          onExportImage={exportAsImage}
          onToggleCode={() => setShowCode(!showCode)}
          showCode={showCode}
          colors={colors}
          onColorChange={handleColorChange}
        />

        <div className="lg:col-span-3">
          <QuantumCanvas
            qubits={qubits.filter((q) => q.visible !== false)}
            selectedQubit={selectedQubit}
            selectedQubits={selectedQubits}
            draggedQubit={draggedQubit}
            showCode={showCode}
            colors={colors}
            canvasRef={canvasRef}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onMouseDown={handleCanvasMouseDown}
            onQubitMouseDown={handleQubitMouseDown}
            onQubitClick={handleQubitClick}
            onUpdateQubitType={updateQubitType}
            onUpdateQubitSize={updateQubitSize}
            onDeleteQubit={deleteQubit}
            onCopyCode={copyCode}
            generatedCode={generateCode()}
            onBringToFront={bringToFront}
            onSendToBack={sendToBack}
            onMoveUp={moveUp}
            onMoveDown={moveDown}
            onUpdateCustomSize={updateQubitCustomSize}
            isSelecting={isSelecting}
            selectionStart={selectionStart}
            selectionEnd={selectionEnd}
            showSelectionRect={showSelectionRect}
            alignmentGuides={alignmentGuides}
            showGrid={showGrid}
            gridSize={gridSize}
          />
        </div>

        <LayerPanel
          qubits={qubits}
          groups={groups}
          selectedQubit={selectedQubit}
          selectedQubits={selectedQubits}
          onSelectQubit={setSelectedQubit}
          onDeleteQubit={deleteQubit}
          onToggleVisibility={toggleQubitVisibility}
          onReorderLayers={reorderLayers}
          onCreateGroup={createGroup}
          onUngroupQubits={ungroupQubits}
          onToggleGroupVisibility={toggleGroupVisibility}
        />
      </div>
    </div>
  )
}
