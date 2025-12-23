import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "John Doe — Software Developer"

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0d0d0d",
          color: "#f2f2f2",
        }}
      >
        <div style={{ fontSize: 72, lineHeight: 1.1 }}>john.doe</div>
        <div style={{ marginTop: 18, fontSize: 28, opacity: 0.85 }}>
          software developer · web engineering
        </div>
        <div
          style={{
            marginTop: 46,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            opacity: 0.9,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#34d399",
            }}
          />
          <div>splunk · wazuh · mitre att&amp;ck</div>
        </div>
      </div>
    ),
    size
  )
}
