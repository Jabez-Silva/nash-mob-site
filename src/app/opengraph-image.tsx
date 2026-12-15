import { ImageResponse } from "next/og";

export const alt = "NASH MOB, organização de Counter-Strike 2";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Imagem padrão de compartilhamento: massa roxa, marca e a trajetória da assinatura "Lineup". */
export default function Image() {
  return new ImageResponse(
    <div
      style={{ width: "100%", height: "100%", display: "flex", background: "#050507", padding: 64 }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <div style={{ display: "flex", gap: 18, fontSize: 40, fontWeight: 800, letterSpacing: 4 }}>
          <span style={{ color: "#f1f1f4" }}>NASH</span>
          <span style={{ color: "#c768f3" }}>MOB</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#f1f1f4",
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 0.95,
          }}
        >
          <span>Cada round</span>
          <span style={{ color: "#6c6f7b" }}>tem um plano.</span>
        </div>
        <span style={{ color: "#a6a8b3", fontSize: 28 }}>Counter-Strike 2</span>
      </div>
      <div
        style={{
          width: 420,
          height: 502,
          display: "flex",
          background: "#2a0a3d",
          borderRadius: 18,
        }}
      >
        <svg width="420" height="502" viewBox="0 0 400 480">
          <path
            d="M96 400 C 120 210, 230 140, 300 180"
            fill="none"
            stroke="#c768f3"
            strokeWidth="5"
            strokeDasharray="10 16"
            strokeLinecap="round"
          />
          <circle cx="96" cy="400" r="11" fill="#f1f1f4" />
          <circle cx="300" cy="180" r="56" fill="#c768f3" fillOpacity="0.28" />
          <circle cx="300" cy="180" r="8" fill="#c768f3" />
        </svg>
      </div>
    </div>,
    size,
  );
}
