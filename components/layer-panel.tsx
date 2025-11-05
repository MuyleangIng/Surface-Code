"use client"

import type React from "react"
import { useState } from "react"
import { Eye, EyeOff, Move, Trash2, ChevronDown, ChevronRight, Folder, FolderOpen } from "lucide-react"

interface QubitInstance {
  id: string
  type: string
  x: number
  y: number
  size: "sm" | "md" | "lg"
  zIndex: number
  customSize?: number
  visible?: boolean
  groupId?: string
}

interface QubitGroup {
  id: string
  name: string
  qubitIds: string[]
  collapsed: boolean
  visible: boolean
}

interface LayerPanelProps {
  qubits: QubitInstance[]
  groups: QubitGroup[]
  selectedQubit: string | null
  selectedQubits: string[]
  onSelectQubit: (id: string) => void
  onDeleteQubit: (id: string) => void
  onToggleVisibility: (id: string) => void
  onReorderLayers: (draggedId: string, targetId: string, position: "above" | "below") => void
  onCreateGroup: () => void
  onUngroupQubits: (groupId: string) => void
  onToggleGroupVisibility: (groupId: string) => void
}

export function LayerPanel({
  qubits,
  groups,
  selectedQubit,
  selectedQubits,
  onSelectQubit,
  onDeleteQubit,
  onToggleVisibility,
  onReorderLayers,
  onCreateGroup,
  onUngroupQubits,
  onToggleGroupVisibility,
}: LayerPanelProps) {
  const [draggedLayer, setDraggedLayer] = useState<string | null>(null)
  const [dragOverLayer, setDragOverLayer] = useState<string | null>(null)
  const [dragPosition, setDragPosition] = useState<"above" | "below">("above")
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set())

  // Sort qubits by zIndex (highest first, like Photoshop)
  const sortedQubits = [...qubits].sort((a, b) => b.zIndex - a.zIndex)
  const ungroupedQubits = sortedQubits.filter((q) => !q.groupId)

  const getQubitIcon = (type: string) => {
    if (type.includes("rectangle")) return "▬"
    if (type.includes("semicircle")) return "◗"
    if (type.includes("square")) return "■"
    return "⊕" // quantum qubit symbol
  }

  const getQubitColor = (type: string) => {
    if (type === "ancilla") return "#2248b5"
    if (type === "data") return "#eea62a"
    if (type === "unused") return "#9ca3af"
    if (type === "control") return "#10b981"
    if (type.includes("dark")) return "#729CF2"
    if (type.includes("light")) return "#B2CBF3"
    return "#6b7280"
  }

  const handleDragStart = (e: React.DragEvent, qubitId: string) => {
    setDraggedLayer(qubitId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/plain", qubitId)
  }

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"

    const rect = e.currentTarget.getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "above" : "below"

    setDragOverLayer(targetId)
    setDragPosition(position)
  }

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    const draggedId = e.dataTransfer.getData("text/plain")

    if (draggedId && draggedId !== targetId) {
      onReorderLayers(draggedId, targetId, dragPosition)
    }

    setDraggedLayer(null)
    setDragOverLayer(null)
  }

  const handleDragEnd = () => {
    setDraggedLayer(null)
    setDragOverLayer(null)
  }

  const toggleGroupCollapse = (groupId: string) => {
    setCollapsedGroups((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(groupId)) {
        newSet.delete(groupId)
      } else {
        newSet.add(groupId)
      }
      return newSet
    })
  }

  const renderQubit = (qubit: QubitInstance, index: number, isInGroup = false) => (
    <div
      key={qubit.id}
      draggable
      onDragStart={(e) => handleDragStart(e, qubit.id)}
      onDragOver={(e) => handleDragOver(e, qubit.id)}
      onDrop={(e) => handleDrop(e, qubit.id)}
      onDragEnd={handleDragEnd}
      className={`
        relative flex items-center p-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors
        ${selectedQubit === qubit.id ? "bg-blue-600 hover:bg-blue-600" : ""}
        ${selectedQubits.includes(qubit.id) ? "bg-blue-500 hover:bg-blue-500" : ""}
        ${draggedLayer === qubit.id ? "opacity-50" : ""}
        ${isInGroup ? "pl-8 bg-gray-750" : ""}
        ${
          dragOverLayer === qubit.id
            ? dragPosition === "above"
              ? "border-t-2 border-t-blue-400"
              : "border-b-2 border-b-blue-400"
            : ""
        }
      `}
      onClick={() => onSelectQubit(qubit.id)}
    >
      {/* Layer number */}
      <div className="text-xs text-gray-400 w-6 text-center">{index + 1}</div>

      {/* Visibility toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleVisibility(qubit.id)
        }}
        className="p-1 hover:bg-gray-600 rounded mr-2"
      >
        {qubit.visible !== false ? <Eye size={14} /> : <EyeOff size={14} className="text-gray-500" />}
      </button>

      {/* Layer thumbnail/icon */}
      <div
        className="w-8 h-8 rounded border border-gray-600 flex items-center justify-center mr-3 text-sm"
        style={{ backgroundColor: getQubitColor(qubit.type) + "20", color: getQubitColor(qubit.type) }}
      >
        {getQubitIcon(qubit.type)}
      </div>

      {/* Layer info */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate capitalize">{qubit.type.replace("-", " ")}</div>
        <div className="text-xs text-gray-400">
          {Math.round(qubit.x)}, {Math.round(qubit.y)} • {qubit.size}
          {qubit.customSize && ` • ${qubit.customSize}px`}
        </div>
      </div>

      {/* Drag handle */}
      <div className="p-1 text-gray-500 hover:text-white">
        <Move size={14} />
      </div>

      {/* Delete button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDeleteQubit(qubit.id)
        }}
        className="p-1 hover:bg-red-600 rounded ml-1 text-gray-500 hover:text-white"
      >
        <Trash2 size={14} />
      </button>
    </div>
  )

  const renderGroup = (group: QubitGroup) => {
    const groupQubits = qubits.filter((q) => q.groupId === group.id).sort((a, b) => b.zIndex - a.zIndex)
    const isCollapsed = collapsedGroups.has(group.id)

    return (
      <div key={group.id} className="border-b border-gray-600">
        {/* Group header */}
        <div
          className="flex items-center p-2 bg-gray-750 hover:bg-gray-700 cursor-pointer"
          onClick={() => toggleGroupCollapse(group.id)}
        >
          <button className="p-1 mr-1">{isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}</button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onToggleGroupVisibility(group.id)
            }}
            className="p-1 hover:bg-gray-600 rounded mr-2"
          >
            {group.visible ? <Eye size={14} /> : <EyeOff size={14} className="text-gray-500" />}
          </button>

          <div className="w-8 h-8 rounded border border-gray-600 flex items-center justify-center mr-3 text-blue-400">
            {isCollapsed ? <Folder size={16} /> : <FolderOpen size={16} />}
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{group.name}</div>
            <div className="text-xs text-gray-400">{groupQubits.length} items</div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onUngroupQubits(group.id)
            }}
            className="p-1 hover:bg-red-600 rounded ml-1 text-gray-500 hover:text-white"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {/* Group contents */}
        {!isCollapsed && groupQubits.map((qubit, index) => renderQubit(qubit, index, true))}
      </div>
    )
  }

  return (
    <div className="w-64 bg-gray-800 text-white border-l border-gray-700 h-full">
      <div className="p-3 border-b border-gray-700">
        <h3 className="font-semibold text-sm">Layers</h3>
        <div className="text-xs text-gray-400 mt-1">
          {qubits.length} layers • {groups.length} groups
        </div>

        {selectedQubits.length >= 2 && (
          <button
            onClick={onCreateGroup}
            className="mt-2 w-full px-2 py-1 bg-blue-600 hover:bg-blue-700 rounded text-xs transition-colors"
          >
            🗂️ Group Selected ({selectedQubits.length})
          </button>
        )}
      </div>

      <div className="overflow-y-auto max-h-96">
        {groups.map(renderGroup)}

        {ungroupedQubits.map((qubit, index) => renderQubit(qubit, index))}

        {qubits.length === 0 && (
          <div className="p-4 text-center text-gray-500 text-sm">
            No layers yet. Drag qubits from the palette to start designing.
          </div>
        )}
      </div>
    </div>
  )
}
