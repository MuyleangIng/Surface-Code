"use client"

export interface BlueRectangleProps {
  size?: "sm" | "md" | "lg"
  shade?: "dark" | "light"
  className?: string
  onClick?: () => void
}

export default function BlueRectangle({ size = "md", shade = "dark", className = "", onClick }: BlueRectangleProps) {
  const sizeClasses = {
    sm: "w-8 h-6",
    md: "w-12 h-8",
    lg: "w-16 h-12",
  }

  const shadeClasses = {
    dark: "bg-blue-500",
    light: "bg-blue-300",
  }

  return (
    <div
      className={`${sizeClasses[size]} ${shadeClasses[shade]} rounded cursor-pointer hover:opacity-80 transition-opacity ${className}`}
      onClick={onClick}
    />
  )
}
