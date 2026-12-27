import { ImageResponse } from 'next/og';

export const alt = 'techAyask — Build • Innovate • Grow | Web & Software Engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          backgroundColor: '#0A0A0A',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(92, 230, 20, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(92, 230, 20, 0.12), transparent 40%)',
          padding: '64px 72px',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          borderBottom: '10px solid #5CE614',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: '#14171A',
                border: '2px solid #5CE614',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#65F31B',
                fontSize: '28px',
                fontWeight: 900,
              }}
            >
              tA
            </div>
            <div style={{ display: 'flex', fontSize: '36px', fontWeight: 800, letterSpacing: '-1px' }}>
              <span style={{ color: '#FFFFFF' }}>tech</span>
              <span style={{ color: '#65F31B' }}>Ayask</span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: '999px',
              border: '1px solid rgba(92,230,20,0.45)',
              backgroundColor: 'rgba(92,230,20,0.12)',
              color: '#65F31B',
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Build • Innovate • Grow
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-2px',
              color: '#FFFFFF',
            }}
          >
            Custom Websites, Web Apps &amp; Software Built to Scale.
          </div>
          <div style={{ fontSize: '26px', color: '#A1A1AA', lineHeight: 1.4 }}>
            Business Websites · E-Commerce · Custom CRM &amp; ERP · Android &amp; iOS Apps · Cloud &amp; AI Automation
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: '24px',
          }}
        >
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#65F31B' }}>
            https://techayask.com
          </div>
          <div style={{ display: 'flex', gap: '24px', fontSize: '20px', color: '#D4D4D8' }}>
            <span>100% Code Ownership</span>
            <span>•</span>
            <span>Transparent INR Pricing</span>
            <span>•</span>
            <span>India &amp; Global</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
