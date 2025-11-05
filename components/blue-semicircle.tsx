"use client"

export interface BlueSemicircleProps {
  size?: "sm" | "md" | "lg"
  shade?: "dark" | "light"
  className?: string
  onClick?: () => void
}

export default function BlueSemicircle({ size = "md", shade = "dark", className = "", onClick }: BlueSemicircleProps) {
  const sizeClasses = {
    sm: "w-8 h-4",
    md: "w-12 h-6",
    lg: "w-16 h-8",
  }

  const shadeClasses = {
    dark: "bg-blue-500",
    light: "bg-blue-300",
  }

  return (
    <div
      className={`${sizeClasses[size]} ${shadeClasses[shade]} rounded-t-full cursor-pointer hover:opacity-80 transition-opacity ${className}`}
      onClick={onClick}
    />
  )
}
