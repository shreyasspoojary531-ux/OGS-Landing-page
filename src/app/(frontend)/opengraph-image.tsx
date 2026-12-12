import { ImageResponse } from 'next/og'

export const alt = 'OGS Softwares — Building a Diversified Technology Ecosystem for the Future'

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
          border: '1px solid rgba(24, 24, 27, 0.08)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: 28,
            fontWeight: 600,
            color: '#0A45FF',
            letterSpacing: '-0.02em',
          }}
        >
          <span>OGS Softwares</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div style={{ fontSize: 54, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.035em' }}>
            Building a Diversified Technology Ecosystem for the Future.
          </div>
          <div style={{ fontSize: 26, color: '#52525B', lineHeight: 1.4 }}>
            Games, business software, AI systems and enterprise technology solutions.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
