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
          backgroundColor: '#090A0C',
          color: '#F5F6F8',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, color: '#BAD0FF', letterSpacing: '-0.02em' }}>
          OGS Softwares
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: '-0.03em' }}>
            Gaming, Software, AI and Enterprise
          </div>
          <div style={{ fontSize: 26, color: '#9A9CA2' }}>
            Diversified technology engineering and product delivery.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
