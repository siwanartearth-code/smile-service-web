import { useState } from 'react';

const LINE_OA = import.meta.env.VITE_LINE_OA_ID || '@smileservice';

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ fontFamily: 'Prompt, sans-serif' }}>
      {/* NAV */}
      <nav style={{ background: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 50, padding: '0 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>😊</span>
            <span style={{ fontWeight: 800, fontSize: 20, color: '#00b900' }}>SMILE SERVICE</span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <a href="/booking" style={{ padding: '8px 18px', background: '#00b900', color: 'white', borderRadius: 10, fontWeight: 600, fontSize: 15 }}>จองรถ</a>
            <a href="/driver" style={{ padding: '8px 18px', border: '2px solid #e2e8f0', borderRadius: 10, fontWeight: 600, fontSize: 15, color: '#64748b' }}>คนขับ</a>
            <a href="/admin/login" style={{ padding: '8px 18px', border: '2px solid #e2e8f0', borderRadius: 10, fontWeight: 600, fontSize: 15, color: '#64748b' }}>Admin</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #00b900 0%, #009900 50%, #006600 100%)', color: 'white', padding: '80px 24px 100px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ background: 'rgba(255,255,255,0.15)', display: 'inline-block', padding: '6px 16px', borderRadius: 99, fontSize: 14, marginBottom: 20 }}>
              🚗 บริการรับส่งผู้สูงอายุ ครบวงจร
            </div>
            <h1 style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.2, marginBottom: 20 }}>
              ส่งคุณพ่อ คุณแม่<br/>ถึงที่หมาย<br/>
              <span style={{ color: '#ffff00' }}>อย่างปลอดภัย</span>
            </h1>
            <p style={{ fontSize: 18, opacity: 0.9, lineHeight: 1.7, marginBottom: 32 }}>
              คนขับที่ได้รับการคัดเลือก เอาใจใส่ผู้สูงอายุเป็นพิเศษ<br/>
              จองผ่าน LINE ได้เลย ไม่ต้องโหลดแอป
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href={`https://line.me/R/oaMessage/${LINE_OA}`} target="_blank"
                style={{ padding: '14px 28px', background: 'white', color: '#00b900', borderRadius: 12, fontWeight: 700, fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
                💬 เพิ่มเพื่อน LINE
              </a>
              <a href="/booking"
                style={{ padding: '14px 28px', background: 'rgba(255,255,255,0.2)', color: 'white', borderRadius: 12, fontWeight: 700, fontSize: 17, border: '2px solid rgba(255,255,255,0.4)' }}>
                📱 จองผ่านเว็บ
              </a>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 160, lineHeight: 1 }}>🚗</div>
            <div style={{ marginTop: 20, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['✅ คนขับผ่านการคัดเลือก','🛡️ ประกันภัยครบ','📍 ติดตามรถ Real-time','❤️ ดูแลผู้สูงอายุเป็นพิเศษ'].map(t => (
                <div key={t} style={{ background: 'rgba(255,255,255,0.15)', padding: '8px 16px', borderRadius: 99, fontSize: 14 }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: 'white', padding: '48px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
          {[
            { num: '500+', label: 'ลูกค้าที่ไว้วางใจ' },
            { num: '4.9⭐', label: 'คะแนนเฉลี่ย' },
            { num: '100%', label: 'คนขับผ่านการตรวจสอบ' },
            { num: '7.00-21.00', label: 'เวลาให้บริการ' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#00b900' }}>{s.num}</div>
              <div style={{ color: '#64748b', marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: '#f8fafc', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 800, marginBottom: 48 }}>ใช้งานง่าย 3 ขั้นตอน</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32 }}>
            {[
              { step: '1', icon: '💬', title: 'แจ้งความต้องการ', desc: 'ส่งข้อความหา LINE OA หรือจองผ่านเว็บ บอกต้นทาง-ปลายทาง วันเวลา' },
              { step: '2', icon: '💳', title: 'ชำระเงิน PromptPay', desc: 'สแกน QR ชำระเงิน ส่งสลิปกลับมาใน LINE ระบบตรวจสอบอัตโนมัติ' },
              { step: '3', icon: '🚗', title: 'คนขับมารับ', desc: 'ติดตามรถ real-time ผ่านแอป คนขับจะโทรแจ้งเมื่อถึงหน้าบ้าน' },
            ].map(s => (
              <div key={s.step} style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, background: '#00b900', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22, margin: '0 auto 20px' }}>{s.step}</div>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ background: 'white', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 800, marginBottom: 12 }}>ราคาโปร่งใส ไม่มีค่าซ่อน</h2>
          <p style={{ textAlign: 'center', color: '#64748b', marginBottom: 48 }}>ราคา Fixed + ค่าระยะทาง เห็นชัดก่อนจ่าย</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { icon: '🚗', type: 'รถเก๋ง', seat: '4 ที่นั่ง', base: 80, per_km: 12, color: '#00b900' },
              { icon: '🚐', type: 'รถตู้', seat: '7-9 ที่นั่ง', base: 120, per_km: 16, color: '#3b82f6' },
              { icon: '♿', type: 'รถวีลแชร์', seat: 'ผู้ช่วยพิเศษ', base: 150, per_km: 18, color: '#8b5cf6' },
            ].map(p => (
              <div key={p.type} style={{ border: `2px solid ${p.color}`, borderRadius: 20, padding: 32, textAlign: 'center' }}>
                <div style={{ fontSize: 56, marginBottom: 12 }}>{p.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 22, color: p.color }}>{p.type}</h3>
                <p style={{ color: '#64748b', marginBottom: 20 }}>{p.seat}</p>
                <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, marginBottom: 12 }}>
                  <div style={{ fontSize: 13, color: '#64748b' }}>ราคาเริ่มต้น</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: p.color }}>฿{p.base}</div>
                </div>
                <div style={{ fontSize: 14, color: '#64748b' }}>+ ฿{p.per_km}/กม.</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: 'white', padding: '72px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>พร้อมให้บริการแล้ววันนี้</h2>
        <p style={{ fontSize: 18, opacity: 0.7, marginBottom: 40 }}>เพิ่มเพื่อน LINE OA เพื่อเริ่มใช้บริการ</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={`https://line.me/R/oaMessage/${LINE_OA}`} target="_blank"
            style={{ padding: '16px 36px', background: '#00b900', color: 'white', borderRadius: 14, fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
            💬 เพิ่มเพื่อน LINE OA
          </a>
          <a href="/driver"
            style={{ padding: '16px 36px', background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: 14, fontWeight: 700, fontSize: 18, border: '2px solid rgba(255,255,255,0.3)' }}>
            🚕 สมัครเป็นคนขับ
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>😊 SMILE SERVICE</div>
        <p style={{ fontSize: 14 }}>บริการรถรับส่งผู้สูงอายุ · 7.00-21.00 น. ทุกวัน</p>
        <p style={{ fontSize: 13, marginTop: 8, opacity: 0.6 }}>© 2024 SMILE SERVICE. All rights reserved.</p>
      </footer>
    </div>
  );
}
