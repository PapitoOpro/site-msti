import { ImageResponse } from "next/og";

/* Ícone provisório (marca geométrica). Ao receber o logotipo oficial, substitua por src/app/icon.png ou icon.svg. */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#4A00A8", borderRadius: 12 }}>
        <div style={{ width: 22, height: 22, border: "5px solid #FFFFFF", transform: "rotate(45deg)" }} />
      </div>
    ),
    size,
  );
}
