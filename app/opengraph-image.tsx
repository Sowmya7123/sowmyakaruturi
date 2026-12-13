import { ImageResponse } from "next/og";

export const alt = "Karuturi Sree Lakshmi Sowmya — Data Analytics & AI Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.25), transparent 50%), radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.22), transparent 50%)",
          padding: "64px",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              border: "1px solid rgba(139, 92, 246, 0.6)",
              background: "rgba(139, 92, 246, 0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            SK
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#c4b5fd",
              letterSpacing: "0.14em",
            }}
          >
            PORTFOLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Karuturi Sree Lakshmi Sowmya
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#a78bfa",
              fontWeight: 600,
            }}
          >
            Data Analytics, Data Science, Generative &amp; Agentic AI
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94a3b8",
            }}
          >
            Python &bull; SQL &bull; Power BI &bull; Tableau &bull; MySQL &bull; Web Technologies
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#64748b",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
          }}
        >
          <span>B.Tech CSE (9.65 CGPA)</span>
          <span>kslsowmya7123@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
