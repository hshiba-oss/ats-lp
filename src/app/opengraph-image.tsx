import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Opinio ATS - 採用管理をもっとシンプルに";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #332c54 0%, #4e878c 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          <span style={{ fontSize: "64px", fontWeight: 700, color: "#ffffff" }}>
            Opinio
          </span>
          <span style={{ fontSize: "64px", fontWeight: 700, color: "#65b891" }}>
            ATS
          </span>
        </div>
        <div
          style={{
            fontSize: "36px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.9)",
            marginBottom: "16px",
          }}
        >
          複数チャネルの応募を、ひとつの画面で管理
        </div>
        <div
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          採用管理をもっとシンプルに
        </div>
      </div>
    ),
    { ...size }
  );
}
