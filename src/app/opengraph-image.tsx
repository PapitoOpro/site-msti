import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento gerada a partir da configuração (nome e slogan). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(120deg, #260059 0%, #4A00A8 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF", borderRadius: 8 }}>
            <div style={{ width: 20, height: 20, border: "5px solid #4A00A8", transform: "rotate(45deg)" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{siteConfig.slogan}</div>
          <div style={{ fontSize: 30, color: "#D9ADFF", maxWidth: 900, lineHeight: 1.35 }}>
            Sistemas, equipamentos, infraestrutura e serviços integrados para food service, fast food e varejo.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
