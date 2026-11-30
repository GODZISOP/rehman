import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1c2219",
          borderRadius: "16px",
          border: "2px solid rgba(226, 185, 111, 0.4)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Shield */}
          <path
            d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
            stroke="#e2b96f"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Interlocking R and G */}
          <path
            d="M11 10H16C18.2 10 20 11.8 20 14C20 16.2 18.2 18 16 18H11V10Z"
            stroke="#e2b96f"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15 18L20 23"
            stroke="#e2b96f"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M21 19.5C20.5 21 18.8 22.5 16 22.5C12.4 22.5 9.5 19.6 9.5 16C9.5 12.4 12.4 9.5 16 9.5"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
