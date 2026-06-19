import { useState } from 'react';
import { bookingAPI } from '../services/api';

const CAR_TYPES = [
  { id: 'sedan',       icon: '🚗', label: 'รถเก๋ง',    seat: '4 ที่นั่ง', base: 80,  per_km: 12 },
  { id: 'van',         icon: '🚐', label: 'รถตู้',     seat: '7 ที่นั่ง', base: 120, per_km: 16 },
  { id: 'wheelchair',  icon: '♿', label: 'วีลแชร์',   seat: 'พิเศษ',     base: 150, per_km: 18 },
];

export default function BookingWeb() {
  const [step, setStep]         = useState(1);
  const [form, setForm]         = useState({ pickup: '', dropoff: '', carType: 'sedan', name: '', phone: '', note: '', date: '', time: '' });
  const [estimate, setEstimate] = useState(null);
  const [booking,  setBooking]  = useState(null);
  const [payment,  setPayment]  = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const car = CAR_TYPES.find(c => c.id === form.carType);

  const getEstimate = async () => {
    setLoading(true); setError('');
    try {
      const r = await bookingAPI.getEstimate({ car_type: form.carType, distance_km: 5, duration_min: 20 });
      setEstimate(r.data);
      setStep(3);
    } catch { setEstimate({ total: car.base + car.per_km * 5 }); setStep(3); }
    finally { setLoading(false); }
  };

  const submitBooking = async () => {
    if (!form.name || !form.phone) { setError('กรุณากรอกชื่อและเบอร์โทร'); return; }
    setLoading(true); setError('');
    try {
      const r = await bookingAPI.create({
        pickup_address: form.pickup, dropoff_address: form.dropoff,
        car_type: form.carType, passenger_name: form.name,
        passenger_phone: form.phone, note: form.note,
        scheduled_time: form.date && form.time ? `${form.date}T${form.time}` : null,
        estimated_total: estimate?.total || car.base,
      });
      setBooking(r.data);
      // initiate payment
      const pay = await bookingAPI.initiatePayment(r.data.id, estimate?.total || car.base);
      setPayment(pay.data);
      setStep(4);
    } catch (e) { setError(e.response?.data?.error || 'เกิดข้อผิดพลาด'); }
    finally { setLoading(false); }
  };

  const inp = { width:'100%', padding:'12px 16px', border:'2px solid #e2e8f0', borderRadius:10, fontSize:15, outline:'none', marginBottom:12 };

  return (
    <div style={{ minHeight:'100vh', background:'#f8fafc' }}>
      {/* Header */}
      <div style={{ background:'#00b900', color:'white', padding:'16px 24px', display:'flex', alignItems:'center', gap:12 }}>
        <a href="/" style={{ color:'white', fontSize:20 }}>←</a>
        <span style={{ fontWeight:700, fontSize:18 }}>😊 จองรถ SMILE SERVICE</span>
      </div>

      {/* Progress */}
      <div style={{ background:'white', padding:'16px 24px', display:'flex', gap:0, borderBottom:'1px solid #e2e8f0' }}>
        {['เลือกเส้นทาง','เลือกรถ','ยืนยัน','ชำระเงิน'].map((l,i) => (
          <div key={l} style={{ flex:1, textAlign:'center' }}>
            <div style={{ width:32, height:32, borderRadius:'50%', background: step>i+1?'#00b900':step===i+1?'#00b900':'#e2e8f0',
              color: step>=i+1?'white':'#94a3b8', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 6px', fontSize:14 }}>
              {step>i+1 ? '✓' : i+1}
            </div>
            <div style={{ fontSize:12, color: step===i+1?'#00b900':'#94a3b8', fontWeight: step===i+1?700:400 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth:600, margin:'0 auto', padding:24 }}>

        {/* Step 1: เส้นทาง */}
        {step===1 && (
          <div className="card">
            <h2 style={{ fontWeight:700, fontSize:20, marginBottom:20 }}>📍 กรอกเส้นทาง</h2>
            <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>ต้นทาง (รับผู้โดยสาร)</label>
            <input style={inp} value={form.pickup} onChange={e=>setForm({...form,pickup:e.target.value})} placeholder="บ้านเลขที่ ถนน ซอย..." />
            <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>ปลายทาง</label>
            <input style={inp} value={form.dropoff} onChange={e=>setForm({...form,dropoff:e.target.value})} placeholder="โรงพยาบาล, คลินิก, ห้างฯ..." />
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
              <div>
                <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>วันที่ (ถ้าต้องการนัด)</label>
                <input type="date" style={inp} value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
              </div>
              <div>
                <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>เวลา</label>
                <input type="time" style={inp} value={form.time} onChange={e=>setForm({...form,time:e.target.value})} />
              </div>
            </div>
            <button onClick={()=>{ if(!form.pickup||!form.dropoff){setError('กรุณากรอกต้นทางและปลายทาง');return;} setError(''); setStep(2); }}
              style={{ width:'100%', padding:14, background:'#00b900', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:700 }}>
              ถัดไป →
            </button>
            {error && <p style={{ color:'#ef4444', fontSize:14, marginTop:10, textAlign:'center' }}>{error}</p>}
          </div>
        )}

        {/* Step 2: เลือกรถ */}
        {step===2 && (
          <div>
            <h2 style={{ fontWeight:700, fontSize:20, marginBottom:20 }}>🚗 เลือกประเภทรถ</h2>
            {CAR_TYPES.map(c => (
              <div key={c.id} onClick={()=>setForm({...form,carType:c.id})}
                style={{ background:'white', border:`2px solid ${form.carType===c.id?'#00b900':'#e2e8f0'}`, borderRadius:16, padding:20, marginBottom:12, cursor:'pointer', display:'flex', alignItems:'center', gap:16 }}>
                <div style={{ fontSize:48 }}>{c.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:18 }}>{c.label}</div>
                  <div style={{ color:'#64748b', fontSize:14 }}>{c.seat}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontWeight:800, fontSize:22, color:'#00b900' }}>฿{c.base}+</div>
                  <div style={{ fontSize:13, color:'#64748b' }}>฿{c.per_km}/กม.</div>
                </div>
              </div>
            ))}
            <div style={{ display:'flex', gap:12 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, padding:14, background:'white', border:'2px solid #e2e8f0', borderRadius:10, fontSize:15, fontWeight:600, cursor:'pointer' }}>← กลับ</button>
              <button onClick={getEstimate} disabled={loading}
                style={{ flex:2, padding:14, background:'#00b900', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:700, cursor:'pointer', opacity:loading?0.7:1 }}>
                {loading ? '⏳ คำนวณ...' : 'ดูราคาและยืนยัน →'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: ยืนยัน */}
        {step===3 && (
          <div className="card">
            <h2 style={{ fontWeight:700, fontSize:20, marginBottom:20 }}>✅ ยืนยันการจอง</h2>
            <div style={{ background:'#f8fafc', borderRadius:12, padding:16, marginBottom:20 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:14 }}>
                <span style={{ color:'#64748b' }}>📍 ต้นทาง</span><span style={{ fontWeight:600, maxWidth:280, textAlign:'right' }}>{form.pickup}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:14 }}>
                <span style={{ color:'#64748b' }}>🏥 ปลายทาง</span><span style={{ fontWeight:600, maxWidth:280, textAlign:'right' }}>{form.dropoff}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:14 }}>
                <span style={{ color:'#64748b' }}>🚗 ประเภทรถ</span><span style={{ fontWeight:600 }}>{car?.icon} {car?.label}</span>
              </div>
            </div>
            <div style={{ background:'#e8fce8', borderRadius:12, padding:16, textAlign:'center', marginBottom:20 }}>
              <div style={{ fontSize:13, color:'#15803d', marginBottom:4 }}>ราคาประมาณ</div>
              <div style={{ fontSize:36, fontWeight:800, color:'#00b900' }}>฿{Math.round(estimate?.total || car?.base || 0).toLocaleString()}</div>
            </div>
            <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>ชื่อผู้โดยสาร *</label>
            <input style={inp} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="ชื่อ-นามสกุล" />
            <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>เบอร์โทรศัพท์ *</label>
            <input style={inp} type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="0812345678" />
            <label style={{ fontWeight:600, fontSize:14, display:'block', marginBottom:6 }}>หมายเหตุ (ถ้ามี)</label>
            <textarea style={{...inp, height:80, resize:'none'}} value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="เช่น ต้องการรถวีลแชร์, มีสัมภาระ..." />
            {error && <p style={{ color:'#ef4444', fontSize:14, marginBottom:12 }}>{error}</p>}
            <div style={{ display:'flex', gap:12 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, padding:14, background:'white', border:'2px solid #e2e8f0', borderRadius:10, fontSize:15, fontWeight:600, cursor:'pointer' }}>← กลับ</button>
              <button onClick={submitBooking} disabled={loading}
                style={{ flex:2, padding:14, background:'#00b900', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:700, cursor:'pointer', opacity:loading?0.7:1 }}>
                {loading ? '⏳ กำลังจอง...' : '✅ จองและชำระเงิน'}
              </button>
            </div>
          </div>
        )}

        {/* Step 4: ชำระเงิน */}
        {step===4 && booking && (
          <div className="card" style={{ textAlign:'center' }}>
            <div style={{ fontSize:56, marginBottom:16 }}>🎉</div>
            <h2 style={{ fontWeight:800, fontSize:22, color:'#00b900', marginBottom:8 }}>จองสำเร็จ!</h2>
            <p style={{ color:'#64748b', marginBottom:20 }}>เลขที่จอง: <strong>{booking.booking_number}</strong></p>
            {payment?.qr_image && (
              <div>
                <p style={{ fontWeight:600, marginBottom:12 }}>สแกน QR ชำระเงิน</p>
                <img src={`data:image/png;base64,${payment.qr_image}`} alt="QR" style={{ width:220, height:220, border:'2px solid #e2e8f0', borderRadius:12, margin:'0 auto 12px', display:'block' }} />
                <p style={{ fontSize:24, fontWeight:800, color:'#00b900', marginBottom:4 }}>฿{Math.round(payment.amount || estimate?.total || 0).toLocaleString()}</p>
              </div>
            )}
            <div style={{ background:'#f8fafc', borderRadius:12, padding:16, textAlign:'left', marginTop:16 }}>
              <p style={{ fontWeight:600, marginBottom:8 }}>📝 ขั้นตอนต่อไป:</p>
              <p style={{ fontSize:14, color:'#64748b', lineHeight:1.7 }}>
                1. ชำระเงินผ่าน PromptPay<br/>
                2. ส่งสลิปผ่าน LINE OA ของเรา<br/>
                3. รอคนขับยืนยัน (ภายใน 5 นาที)<br/>
                4. ติดตามรถ real-time
              </p>
            </div>
            <a href={`https://line.me/R/oaMessage/${import.meta.env.VITE_LINE_OA_ID}`} target="_blank"
              style={{ display:'block', marginTop:20, padding:'14px', background:'#00b900', color:'white', borderRadius:10, fontWeight:700, fontSize:16 }}>
              💬 ส่งสลิปใน LINE
            </a>
            <a href="/" style={{ display:'block', marginTop:12, color:'#64748b', fontSize:14 }}>กลับหน้าหลัก</a>
          </div>
        )}
      </div>
    </div>
  );
}
