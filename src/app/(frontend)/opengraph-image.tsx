import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAFAFA',
          color: '#18181B',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, color: '#3B55E6', letterSpacing: '-0.02em' }}>
          OGS Softwares
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: 52, fontWeight: 600, letterSpacing: '-0.03em' }}>
            Building a Diversified Technology Ecosystem for the Future.
          </div>
          <div style={{ fontSize: 26, color: '#52525B' }}>
            Technology for Everyone. Solutions for Every Industry.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
