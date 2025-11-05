"use client"

import BlueRectangle from "./blue-rectangle"
import BlueSemicircle from "./blue-semicircle"

export interface GeometricQubitProps {
  type?: "rectangle-dark" | "rectangle-light" | "semicircle-dark" | "semicircle-light"
  size?: "sm" | "md" | "lg"
  className?: string
  onClick?: () => void
}

export default function GeometricQubit({
  type = "rectangle-dark",
  size = "md",
  className = "",
  onClick,
}: GeometricQubitProps) {
  const renderQubit = () => {
    switch (type) {
      case "rectangle-dark":
        return <BlueRectangle size={size} shade="dark" onClick={onClick} />
      case "rectangle-light":
        return <BlueRectangle size={size} shade="light" onClick={onClick} />
      case "semicircle-dark":
        return <BlueSemicircle size={size} shade="dark" onClick={onClick} />
      case "semicircle-light":
        return <BlueSemicircle size={size} shade="light" onClick={onClick} />
      default:
        return <BlueRectangle size={size} shade="dark" onClick={onClick} />
    }
  }

  return <div className={`inline-block ${className}`}>{renderQubit()}</div>
}
