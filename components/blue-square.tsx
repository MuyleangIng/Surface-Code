export interface BlueSquareProps {
  variant?: "dark" | "light"
  size?: number // Size in pixels
  className?: string
}

export function BlueSquare({ variant = "dark", size = 40, className = "" }: BlueSquareProps) {
  const bgColor = variant === "dark" ? "bg-blue-600" : "bg-blue-300"

  return <div className={`${bgColor} ${className}`} style={{ width: `${size}px`, height: `${size}px` }} />
}

export default BlueSquare
