import { QuantumProcessorAuto, QuantumProcessorAutoD5Example } from "@/components/surface-code"
import {GeneratedQuantumLayout} from "@/components/quantum-processor";
// or just the preset
// import { QuantumProcessorAutoD5Example } from "@/components/surface-code"

export default function Page() {
    return (
        <main className="p-6">
            <GeneratedQuantumLayout
                label="My layout"
                scale={0.8}
                nodeScale={0.8} // spacing between nodes (smaller value = more space)
            />

        </main>
    )
}
// "use client"
//
//
// import {SurfaceCodeEditor} from "@/components/surface-code-editor";
//
// export default function Home() {
//     return (
//         <div className="min-h-screen bg-gray-100">
//             <header className="bg-blue-600 text-white p-4">
//                 <h1 className="text-3xl font-bold">Quantum Surface Code Editor</h1>
//                 <p className="text-sm">Design quantum circuits: Alt+Drag to select, Copy/Paste/Delete, Ctrl+Scroll to zoom.</p>
//             </header>
//             <main className="p-4">
//                 <SurfaceCodeEditor rows={60} cols={80} cellSize={18} className="w-full" />
//             </main>
//         </div>
//     )
// }