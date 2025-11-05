"use client"
import { QuantumQubit } from "./quantum-qubit"

type Props = {
    scale?: number
    label?: string
    padding?: number     // outer padding around the layout
    bg?: string
    border?: boolean
    className?: string
    nodeScale?: number   // <— NEW: shrink each qubit to create spacing between nodes
}

export function GeneratedQuantumLayout({
                                           scale = 1,
                                           label,
                                           padding = 12,
                                           bg = "#fff",
                                           border = true,
                                           className = "",
                                           nodeScale = 0.84,     // try 0.80–0.90 to taste
                                       }: Props) {
    const W = 3000, H = 1800

    return (
        <div
            className={`relative ${className}`}
            style={{
                width: W * scale,
                height: H * scale,
                padding,
                background: bg,
                border: border ? "1px solid #e5e7eb" : "none",
                borderRadius: 12,
                boxSizing: "content-box",
            }}
        >
            {/* Apply scale to all node contents to create inter-node spacing */}
            <div
                className="nodes absolute top-0 left-0 origin-top-left"
                style={{ transform: `scale(${scale})` }}
            >
                <div className="absolute" style={{ left: "450px", top: "150px", zIndex: "0" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "150px", zIndex: "1" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "150px", zIndex: "2" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "150px", zIndex: "3" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "150px", zIndex: "4" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "150px", zIndex: "5" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "150px", zIndex: "6" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "150px", zIndex: "7" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "150px", zIndex: "8" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "150px", zIndex: "9" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "150px", zIndex: "10" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "150px", zIndex: "11" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "150px", zIndex: "12" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "150px", zIndex: "13" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "150px", zIndex: "14" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "150px", zIndex: "15" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "150px", zIndex: "16" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "150px", zIndex: "17" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "150px", zIndex: "18" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "150px", zIndex: "19" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "150px", zIndex: "20" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "150px", zIndex: "21" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "150px", zIndex: "22" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "150px", zIndex: "23" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "150px", zIndex: "24" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "180px", zIndex: "25" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "180px", zIndex: "26" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "180px", zIndex: "27" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "180px", zIndex: "28" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "180px", zIndex: "29" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "180px", zIndex: "30" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "180px", zIndex: "31" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "180px", zIndex: "32" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "180px", zIndex: "33" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "180px", zIndex: "34" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "180px", zIndex: "35" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "180px", zIndex: "36" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "180px", zIndex: "37" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "180px", zIndex: "38" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "180px", zIndex: "39" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "180px", zIndex: "40" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "180px", zIndex: "41" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "180px", zIndex: "42" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "180px", zIndex: "43" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "180px", zIndex: "44" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "180px", zIndex: "45" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "180px", zIndex: "46" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "180px", zIndex: "47" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "180px", zIndex: "48" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "210px", zIndex: "49" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "210px", zIndex: "50" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "210px", zIndex: "51" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "210px", zIndex: "52" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "210px", zIndex: "53" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "210px", zIndex: "54" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "210px", zIndex: "55" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "210px", zIndex: "56" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "210px", zIndex: "57" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "210px", zIndex: "58" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "210px", zIndex: "59" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "210px", zIndex: "60" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "210px", zIndex: "61" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "210px", zIndex: "62" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "210px", zIndex: "63" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "210px", zIndex: "64" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "210px", zIndex: "65" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "210px", zIndex: "66" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "210px", zIndex: "67" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "210px", zIndex: "68" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "210px", zIndex: "69" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "210px", zIndex: "70" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "210px", zIndex: "71" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "210px", zIndex: "72" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "210px", zIndex: "73" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "240px", zIndex: "74" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "240px", zIndex: "75" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "240px", zIndex: "76" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "240px", zIndex: "77" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                {/*<div className="absolute" style={{ left: "690px", top: "240px", zIndex: "78" }}>*/}
                {/*    <QuantumQubit type="unused" size="md" />*/}
                {/*</div>*/}
                <div className="absolute" style={{ left: "720px", top: "240px", zIndex: "79" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "240px", zIndex: "80" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "240px", zIndex: "81" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "240px", zIndex: "82" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "240px", zIndex: "83" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "240px", zIndex: "84" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "240px", zIndex: "85" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "240px", zIndex: "86" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "240px", zIndex: "87" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "240px", zIndex: "88" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "240px", zIndex: "89" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "240px", zIndex: "90" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "240px", zIndex: "91" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "240px", zIndex: "92" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "240px", zIndex: "93" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "240px", zIndex: "94" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "240px", zIndex: "95" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "240px", zIndex: "96" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "240px", zIndex: "97" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "240px", zIndex: "98" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "270px", zIndex: "99" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "270px", zIndex: "100" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "270px", zIndex: "101" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "270px", zIndex: "102" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "270px", zIndex: "103" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "270px", zIndex: "104" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "270px", zIndex: "105" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "270px", zIndex: "106" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "270px", zIndex: "107" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "270px", zIndex: "108" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "270px", zIndex: "109" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "270px", zIndex: "110" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "270px", zIndex: "111" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "270px", zIndex: "112" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "270px", zIndex: "113" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "270px", zIndex: "114" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "270px", zIndex: "115" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "270px", zIndex: "116" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "270px", zIndex: "117" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "270px", zIndex: "118" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "270px", zIndex: "119" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "270px", zIndex: "120" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "270px", zIndex: "121" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "270px", zIndex: "122" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "270px", zIndex: "123" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "300px", zIndex: "124" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "300px", zIndex: "125" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "300px", zIndex: "126" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "300px", zIndex: "127" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "300px", zIndex: "128" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "300px", zIndex: "129" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "300px", zIndex: "130" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "300px", zIndex: "131" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "300px", zIndex: "132" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "300px", zIndex: "133" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "300px", zIndex: "134" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "300px", zIndex: "135" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "300px", zIndex: "136" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "300px", zIndex: "137" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "300px", zIndex: "138" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "300px", zIndex: "139" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "300px", zIndex: "140" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "300px", zIndex: "141" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "300px", zIndex: "142" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "300px", zIndex: "143" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "300px", zIndex: "144" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "300px", zIndex: "145" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "300px", zIndex: "146" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "300px", zIndex: "147" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "330px", zIndex: "148" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "330px", zIndex: "149" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "330px", zIndex: "150" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "330px", zIndex: "151" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "330px", zIndex: "152" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "330px", zIndex: "153" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "330px", zIndex: "154" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "330px", zIndex: "155" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "330px", zIndex: "156" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "330px", zIndex: "157" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "330px", zIndex: "158" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "330px", zIndex: "159" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "330px", zIndex: "160" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "330px", zIndex: "161" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "330px", zIndex: "162" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "330px", zIndex: "163" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "330px", zIndex: "164" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "330px", zIndex: "165" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "330px", zIndex: "166" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "330px", zIndex: "167" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "330px", zIndex: "168" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "330px", zIndex: "169" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "330px", zIndex: "170" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "330px", zIndex: "171" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "330px", zIndex: "172" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "360px", zIndex: "173" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "360px", zIndex: "174" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "360px", zIndex: "175" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "360px", zIndex: "176" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "360px", zIndex: "177" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "360px", zIndex: "178" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "360px", zIndex: "179" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "360px", zIndex: "180" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "360px", zIndex: "181" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "360px", zIndex: "182" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "360px", zIndex: "183" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "360px", zIndex: "184" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "360px", zIndex: "185" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "360px", zIndex: "186" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "360px", zIndex: "187" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "360px", zIndex: "188" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "360px", zIndex: "189" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "360px", zIndex: "190" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "360px", zIndex: "191" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "360px", zIndex: "192" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "360px", zIndex: "193" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "360px", zIndex: "194" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "360px", zIndex: "195" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "360px", zIndex: "196" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "390px", zIndex: "197" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "390px", zIndex: "198" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "390px", zIndex: "199" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "390px", zIndex: "200" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "390px", zIndex: "201" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "390px", zIndex: "202" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "390px", zIndex: "203" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "390px", zIndex: "204" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "390px", zIndex: "205" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "390px", zIndex: "206" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "390px", zIndex: "207" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "390px", zIndex: "208" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "390px", zIndex: "209" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "390px", zIndex: "210" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "390px", zIndex: "211" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "390px", zIndex: "212" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "390px", zIndex: "213" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "390px", zIndex: "214" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "390px", zIndex: "215" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "390px", zIndex: "216" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "390px", zIndex: "217" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "390px", zIndex: "218" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "390px", zIndex: "219" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "390px", zIndex: "220" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "390px", zIndex: "221" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "420px", zIndex: "222" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "420px", zIndex: "223" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "420px", zIndex: "224" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "420px", zIndex: "225" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "420px", zIndex: "226" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "420px", zIndex: "227" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "420px", zIndex: "228" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "420px", zIndex: "229" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "420px", zIndex: "230" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "420px", zIndex: "231" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "420px", zIndex: "232" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "420px", zIndex: "233" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "420px", zIndex: "234" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "420px", zIndex: "235" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "420px", zIndex: "236" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "420px", zIndex: "237" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "420px", zIndex: "238" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "420px", zIndex: "239" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "420px", zIndex: "240" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "420px", zIndex: "241" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "420px", zIndex: "242" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "420px", zIndex: "243" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "420px", zIndex: "244" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "420px", zIndex: "245" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "450px", zIndex: "246" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "450px", zIndex: "247" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "450px", zIndex: "248" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "450px", zIndex: "249" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "450px", zIndex: "250" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "450px", zIndex: "251" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "450px", zIndex: "252" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "450px", zIndex: "253" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "450px", zIndex: "254" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "450px", zIndex: "255" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "450px", zIndex: "256" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "450px", zIndex: "257" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "450px", zIndex: "258" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "450px", zIndex: "259" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "450px", zIndex: "260" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "450px", zIndex: "261" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "450px", zIndex: "262" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "450px", zIndex: "263" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "450px", zIndex: "264" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "450px", zIndex: "265" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "450px", zIndex: "266" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "450px", zIndex: "267" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "450px", zIndex: "268" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "450px", zIndex: "269" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "450px", zIndex: "270" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "480px", zIndex: "271" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "480px", zIndex: "272" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "480px", zIndex: "273" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "480px", zIndex: "274" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "480px", zIndex: "275" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "480px", zIndex: "276" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "480px", zIndex: "277" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "480px", zIndex: "278" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "480px", zIndex: "279" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "480px", zIndex: "280" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "480px", zIndex: "281" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "480px", zIndex: "282" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "480px", zIndex: "283" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "480px", zIndex: "284" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "480px", zIndex: "285" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "480px", zIndex: "286" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "480px", zIndex: "287" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "480px", zIndex: "288" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "480px", zIndex: "289" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "480px", zIndex: "290" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "480px", zIndex: "291" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "480px", zIndex: "292" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "480px", zIndex: "293" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "480px", zIndex: "294" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "510px", zIndex: "295" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "510px", zIndex: "296" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "510px", zIndex: "297" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "510px", zIndex: "298" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "510px", zIndex: "299" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "510px", zIndex: "300" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "510px", zIndex: "301" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "510px", zIndex: "302" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "510px", zIndex: "303" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "510px", zIndex: "304" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "510px", zIndex: "305" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "510px", zIndex: "306" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "510px", zIndex: "307" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "510px", zIndex: "308" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "510px", zIndex: "309" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "510px", zIndex: "310" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "510px", zIndex: "311" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "510px", zIndex: "312" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "510px", zIndex: "313" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "510px", zIndex: "314" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "510px", zIndex: "315" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "510px", zIndex: "316" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "510px", zIndex: "317" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "510px", zIndex: "318" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "510px", zIndex: "319" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "540px", zIndex: "320" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "540px", zIndex: "321" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "540px", zIndex: "322" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "540px", zIndex: "323" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "540px", zIndex: "324" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "540px", zIndex: "325" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "540px", zIndex: "326" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "540px", zIndex: "327" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "540px", zIndex: "328" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "540px", zIndex: "329" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "540px", zIndex: "330" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "540px", zIndex: "331" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "540px", zIndex: "332" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "540px", zIndex: "333" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "540px", zIndex: "334" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "540px", zIndex: "335" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "540px", zIndex: "336" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "540px", zIndex: "337" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "540px", zIndex: "338" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "540px", zIndex: "339" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "540px", zIndex: "340" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "540px", zIndex: "341" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "540px", zIndex: "342" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "540px", zIndex: "343" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "570px", zIndex: "344" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "570px", zIndex: "345" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "570px", zIndex: "346" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "570px", zIndex: "347" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "570px", zIndex: "348" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "570px", zIndex: "349" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "570px", zIndex: "350" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "570px", zIndex: "351" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "570px", zIndex: "352" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "570px", zIndex: "353" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "570px", zIndex: "354" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "570px", zIndex: "355" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "570px", zIndex: "356" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "570px", zIndex: "357" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "570px", zIndex: "358" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "570px", zIndex: "359" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "570px", zIndex: "360" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "570px", zIndex: "361" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "570px", zIndex: "362" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "570px", zIndex: "363" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "570px", zIndex: "364" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "570px", zIndex: "365" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "570px", zIndex: "366" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "570px", zIndex: "367" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "570px", zIndex: "368" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "600px", zIndex: "369" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "600px", zIndex: "370" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "600px", zIndex: "371" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "600px", zIndex: "372" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "600px", zIndex: "373" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "600px", zIndex: "374" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "600px", zIndex: "375" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "600px", zIndex: "376" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "600px", zIndex: "377" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "600px", zIndex: "378" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "600px", zIndex: "379" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "600px", zIndex: "380" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "600px", zIndex: "381" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "600px", zIndex: "382" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "600px", zIndex: "383" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "600px", zIndex: "384" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "600px", zIndex: "385" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "600px", zIndex: "386" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "600px", zIndex: "387" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "600px", zIndex: "388" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "600px", zIndex: "389" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "600px", zIndex: "390" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "600px", zIndex: "391" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "600px", zIndex: "392" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "630px", zIndex: "393" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "630px", zIndex: "394" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "630px", zIndex: "395" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "630px", zIndex: "396" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "630px", zIndex: "397" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "630px", zIndex: "398" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "630px", zIndex: "399" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "630px", zIndex: "400" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "630px", zIndex: "401" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "630px", zIndex: "402" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "630px", zIndex: "403" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "630px", zIndex: "404" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "630px", zIndex: "405" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "630px", zIndex: "406" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "630px", zIndex: "407" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "630px", zIndex: "408" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "630px", zIndex: "409" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "630px", zIndex: "410" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "630px", zIndex: "411" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "630px", zIndex: "412" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "630px", zIndex: "413" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "630px", zIndex: "414" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "630px", zIndex: "415" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "630px", zIndex: "416" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "630px", zIndex: "417" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "660px", zIndex: "418" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "660px", zIndex: "419" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "660px", zIndex: "420" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "660px", zIndex: "421" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "660px", zIndex: "422" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "660px", zIndex: "423" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "660px", zIndex: "424" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "660px", zIndex: "425" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "660px", zIndex: "426" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "660px", zIndex: "427" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "660px", zIndex: "428" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "660px", zIndex: "429" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "660px", zIndex: "430" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "660px", zIndex: "431" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "660px", zIndex: "432" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "660px", zIndex: "433" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "660px", zIndex: "434" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "660px", zIndex: "435" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "660px", zIndex: "436" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "660px", zIndex: "437" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "660px", zIndex: "438" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "660px", zIndex: "439" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "660px", zIndex: "440" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "660px", zIndex: "441" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "690px", zIndex: "442" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "690px", zIndex: "443" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "690px", zIndex: "444" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "690px", zIndex: "445" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "690px", zIndex: "446" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "690px", zIndex: "447" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "690px", zIndex: "448" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "690px", zIndex: "449" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "690px", zIndex: "450" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "690px", zIndex: "451" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "690px", zIndex: "452" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "690px", zIndex: "453" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "690px", zIndex: "454" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "690px", zIndex: "455" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "690px", zIndex: "456" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "690px", zIndex: "457" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "690px", zIndex: "458" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "690px", zIndex: "459" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "690px", zIndex: "460" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "690px", zIndex: "461" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "690px", zIndex: "462" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "690px", zIndex: "463" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "690px", zIndex: "464" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "690px", zIndex: "465" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "690px", zIndex: "466" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "720px", zIndex: "467" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "720px", zIndex: "468" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "720px", zIndex: "469" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "720px", zIndex: "470" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "720px", zIndex: "471" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "720px", zIndex: "472" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "720px", zIndex: "473" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "720px", zIndex: "474" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "720px", zIndex: "475" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "720px", zIndex: "476" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "720px", zIndex: "477" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "720px", zIndex: "478" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "720px", zIndex: "479" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "720px", zIndex: "480" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "720px", zIndex: "481" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "720px", zIndex: "482" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "720px", zIndex: "483" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "720px", zIndex: "484" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "720px", zIndex: "485" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "720px", zIndex: "486" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "720px", zIndex: "487" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "720px", zIndex: "488" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "720px", zIndex: "489" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "720px", zIndex: "490" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "750px", zIndex: "491" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "750px", zIndex: "492" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "750px", zIndex: "493" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "750px", zIndex: "494" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "750px", zIndex: "495" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "750px", zIndex: "496" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "750px", zIndex: "497" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "750px", zIndex: "498" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "750px", zIndex: "499" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "750px", zIndex: "500" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "750px", zIndex: "501" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "750px", zIndex: "502" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "750px", zIndex: "503" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "750px", zIndex: "504" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "750px", zIndex: "505" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "750px", zIndex: "506" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "750px", zIndex: "507" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "750px", zIndex: "508" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "750px", zIndex: "509" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "750px", zIndex: "510" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "750px", zIndex: "511" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "750px", zIndex: "512" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "750px", zIndex: "513" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "750px", zIndex: "514" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "750px", zIndex: "515" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "780px", zIndex: "516" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "780px", zIndex: "517" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "780px", zIndex: "518" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "780px", zIndex: "519" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "780px", zIndex: "520" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "780px", zIndex: "521" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "780px", zIndex: "522" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "780px", zIndex: "523" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "780px", zIndex: "524" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "780px", zIndex: "525" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "780px", zIndex: "526" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "780px", zIndex: "527" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "780px", zIndex: "528" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "780px", zIndex: "529" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "780px", zIndex: "530" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "780px", zIndex: "531" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "780px", zIndex: "532" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "780px", zIndex: "533" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "780px", zIndex: "534" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "780px", zIndex: "535" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "780px", zIndex: "536" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "780px", zIndex: "537" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "780px", zIndex: "538" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "780px", zIndex: "539" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "810px", zIndex: "540" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "810px", zIndex: "541" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "810px", zIndex: "542" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "810px", zIndex: "543" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "810px", zIndex: "544" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "810px", zIndex: "545" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "810px", zIndex: "546" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "810px", zIndex: "547" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "810px", zIndex: "548" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "810px", zIndex: "549" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "810px", zIndex: "550" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "810px", zIndex: "551" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "810px", zIndex: "552" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "810px", zIndex: "553" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "810px", zIndex: "554" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "810px", zIndex: "555" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "810px", zIndex: "556" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "810px", zIndex: "557" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "810px", zIndex: "558" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "810px", zIndex: "559" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "810px", zIndex: "560" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "810px", zIndex: "561" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "810px", zIndex: "562" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "810px", zIndex: "563" }}>
                    <QuantumQubit type="data" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "810px", zIndex: "564" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "480px", top: "840px", zIndex: "565" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "540px", top: "840px", zIndex: "566" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "600px", top: "840px", zIndex: "567" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "660px", top: "840px", zIndex: "568" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "720px", top: "840px", zIndex: "569" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "780px", top: "840px", zIndex: "570" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "840px", top: "840px", zIndex: "571" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "900px", top: "840px", zIndex: "572" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "960px", top: "840px", zIndex: "573" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1020px", top: "840px", zIndex: "574" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1080px", top: "840px", zIndex: "575" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1140px", top: "840px", zIndex: "576" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1200px", top: "840px", zIndex: "577" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1260px", top: "840px", zIndex: "578" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1320px", top: "840px", zIndex: "579" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1380px", top: "840px", zIndex: "580" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1440px", top: "840px", zIndex: "581" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1500px", top: "840px", zIndex: "582" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1560px", top: "840px", zIndex: "583" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1620px", top: "840px", zIndex: "584" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1680px", top: "840px", zIndex: "585" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1740px", top: "840px", zIndex: "586" }}>
                    <QuantumQubit type="ancilla" size="md" />
                </div>
                <div className="absolute" style={{ left: "1800px", top: "840px", zIndex: "587" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1860px", top: "840px", zIndex: "588" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "450px", top: "870px", zIndex: "589" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "510px", top: "870px", zIndex: "590" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "570px", top: "870px", zIndex: "591" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "630px", top: "870px", zIndex: "592" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "690px", top: "870px", zIndex: "593" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "750px", top: "870px", zIndex: "594" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "810px", top: "870px", zIndex: "595" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "870px", top: "870px", zIndex: "596" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "930px", top: "870px", zIndex: "597" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "990px", top: "870px", zIndex: "598" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1050px", top: "870px", zIndex: "599" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1110px", top: "870px", zIndex: "600" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1170px", top: "870px", zIndex: "601" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1230px", top: "870px", zIndex: "602" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1290px", top: "870px", zIndex: "603" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1350px", top: "870px", zIndex: "604" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1410px", top: "870px", zIndex: "605" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1470px", top: "870px", zIndex: "606" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1530px", top: "870px", zIndex: "607" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1590px", top: "870px", zIndex: "608" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1650px", top: "870px", zIndex: "609" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1710px", top: "870px", zIndex: "610" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1770px", top: "870px", zIndex: "611" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1830px", top: "870px", zIndex: "612" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
                <div className="absolute" style={{ left: "1890px", top: "870px", zIndex: "613" }}>
                    <QuantumQubit type="unused" size="md" />
                </div>
            </div>

            {label && (
                <div className="absolute -top-3 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
                    {label}
                </div>
            )}

            {/* styled-jsx: scale inner content of each absolute node */}
            <style jsx>{`
        .nodes > :global(div.absolute) > :global(*) {
          transform: scale(${nodeScale});
          transform-origin: center;
        }
      `}</style>
        </div>
    )
}


