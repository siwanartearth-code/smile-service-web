import { useState, useEffect } from 'react';
import { driverWebAPI } from '../services/api';

export default function DriverPortal() {
  const [logged, setLogged]   = useState(!!localStorage.getItem('smile_web_token'));
  const [phone,  setPhone]    = useState('');
  const [driver, setDriver]   = useState(null);
  const [tab,    setTab]      = useState('home');
  const [jobs,   setJobs]     = useState([]);
  const [earnings, setEarnings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => {
    if (!logged) return;
    driverWebAPI.getMe()
      .then(r => setDriver(r.data))
      .catch(() => { localStorage.removeItem('smile_web_token'); setLogged(false); });
  }, [logged]);

  useEffect(() => {
    if (!logged) return;
    if (tab === 'jobs')     driverWebAPI.getJobs('active').then(r => setJobs(r.data?.jobs || r.data || [])).catch(()=>{});
    if (tab === 'earnings') driverWebAPI.getEarnings('30').then(r => setEarnings(r.data)).catch(()=>{});
  }, [tab, logged]);

  const login = async (e) => {
    e.preventDefault(); setLoading(true); setError('');
    try {
      const r = await driverWebAPI.login(phone);
      localStorage.setItem('smile_web_token', r.data.token);
      setLogged(true);
    } catch { setError('ไม่พบบัญชีคนขับ กรุณาตรวจสอบเบอร์โทร'); }
    finally { setLoading(false); }
  };

  const logout = () => { localStorage.removeItem('smile_web_token'); setLogged(false); setDriver(null); };
  const toggleOnline = async () => {
    await driverWebAPI.setOnline(!driver?.is_online);
    setDriver(d => ({...d, is_online: !d.is_online}));
  };

  const inp = { width:'100%', padding:'12px 16px', border:'2px solid #e2e8f0', borderRadius:10, fontSize:15, outline:'none', marginBottom:12 };

  // LOGIN
  if (!logged) return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#f97316,#ea580c)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ background:'white', borderRadius:24, padding:40, width:'100%', maxWidth:400, boxShadow:'0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ fontSize:56 }}>🚕</div>
          <h1 style={{ fontSize:22, fontWeight:800 }}>คนขับ SMILE SERVICE</h1>
          <p style={{ color:'#64748b', marginTop:4 }}>Driver Portal</p>
        </div>
        <form onSubmit={login}>
          <label style={{ display:'block', marginBottom:8, fontWeight:600 }}>เบอร์โทรที่ลงทะเบียน</label>
          <input style={inp} type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="0812345678" autoFocus />
          {error && <p style={{ color:'#ef4444', fontSize:14, marginBottom:12 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ width:'100%', padding:14, background:'#f97316', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:700, cursor:'pointer' }}>
            {loading ? '⏳ กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>
        <div style={{ textAlign:'center', marginTop:20 }}>
          <a href="/driver-register" style={{ color:'#f97316', fontSize:14, fontWeight:600 }}>ยังไม่มีบัญชี? สมัครที่นี่ →</a>
        </div>
        <a href="/" style={{ display:'block', textAlign:'center', marginTop:12, color:'#64748b', fontSize:14 }}>← กลับหน้าหลัก</a>
      </div>
    </div>
  );

  // PORTAL
  return (
    <div style={{ minHeight:'100vh', background:'#f8fafc', fontFamily:'Prompt, sans-serif' }}>
      {/* Header */}
      <div style={{ background:'#f97316', color:'white', padding:'16px 24px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:28 }}>🚕</span>
          <div>
            <div style={{ fontWeight:700 }}>{driver?.name || 'คนขับ'}</div>
            <div style={{ fontSize:13, opacity:0.8 }}>{driver?.car_type} · {driver?.car_plate}</div>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={toggleOnline} style={{ padding:'8px 16px', borderRadius:99, border:'2px solid white', background: driver?.is_online ? 'white' : 'transparent', color: driver?.is_online ? '#f97316' : 'white', fontWeight:700, cursor:'pointer', fontSize:14 }}>
            {driver?.is_online ? '🟢 ออนไลน์' : '⚫ ออฟไลน์'}
          </button>
          <button onClick={logout} style={{ background:'rgba(255,255,255,0.2)', border:'none', color:'white', padding:'8px 14px', borderRadius:8, cursor:'pointer', fontSize:14 }}>ออก</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background:'white', display:'flex', borderBottom:'1px solid #e2e8f0' }}>
        {[['home','🏠 หน้าหลัก'],['jobs','📋 งาน'],['earnings','💰 รายได้']].map(([v,l]) => (
          <button key={v} onClick={()=>setTab(v)} style={{ flex:1, padding:'14px', border:'none', background:'none', fontWeight:600, fontSize:15, borderBottom:`3px solid ${tab===v?'#f97316':'transparent'}`, color:tab===v?'#f97316':'#64748b', cursor:'pointer' }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:700, margin:'0 auto', padding:24 }}>

        {/* HOME */}
        {tab==='home' && (
          <div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:20 }}>
              {[
                { label:'งานวันนี้', value: driver?.total_trips || 0, icon:'🚗', color:'#f97316' },
                { label:'คะแนน', value: driver?.rating ? Number(driver.rating).toFixed(1)+'⭐' : '-', icon:'⭐', color:'#f59e0b' },
              ].map(s => (
                <div key={s.label} className="card" style={{ textAlign:'center', borderTop:`4px solid ${s.color}` }}>
                  <div style={{ fontSize:32 }}>{s.icon}</div>
                  <div style={{ fontSize:28, fontWeight:800, color:s.color, margin:'8px 0 4px' }}>{s.value}</div>
                  <div style={{ fontSize:13, color:'#64748b' }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 style={{ fontWeight:700, marginBottom:12 }}>สถานะ</h3>
              <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:'1px solid #f1f5f9' }}>
                <span style={{ width:12, height:12, borderRadius:'50%', background: driver?.is_online?'#22c55e':'#94a3b8', display:'inline-block' }}/>
                <span style={{ fontWeight:600 }}>{driver?.is_online ? 'ออนไลน์ พร้อมรับงาน' : 'ออฟไลน์'}</span>
              </div>
              <div style={{ padding:'12px 0', borderBottom:'1px solid #f1f5f9', display:'flex', justifyContent:'space-between' }}>
                <span style={{ color:'#64748b' }}>ประเภทรถ</span>
                <span style={{ fontWeight:600 }}>{driver?.car_type}</span>
              </div>
              <div style={{ padding:'12px 0', display:'flex', justifyContent:'space-between' }}>
                <span style={{ color:'#64748b' }}>ทะเบียน</span>
                <span style={{ fontWeight:600 }}>{driver?.car_plate}</span>
              </div>
            </div>
          </div>
        )}

        {/* JOBS */}
        {tab==='jobs' && (
          <div>
            <h2 style={{ fontWeight:700, fontSize:20, marginBottom:16 }}>📋 งานของฉัน</h2>
            {jobs.length===0 ? (
              <div className="card" style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>
                <div style={{ fontSize:48, marginBottom:12 }}>📭</div>
                <p>ยังไม่มีงานในขณะนี้</p>
              </div>
            ) : jobs.map(j => (
              <div key={j.id} className="card" style={{ marginBottom:12 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                  <span style={{ fontWeight:700, color:'#f97316' }}>#{j.booking_number}</span>
                  <span style={{ fontWeight:700, color:'#00b900' }}>฿{Number(j.estimated_total||0).toLocaleString()}</span>
                </div>
                <div style={{ fontSize:14, color:'#64748b', marginBottom:4 }}>📍 {j.pickup_address}</div>
                <div style={{ fontSize:14, color:'#64748b' }}>🏥 {j.dropoff_address}</div>
              </div>
            ))}
          </div>
        )}

        {/* EARNINGS */}
        {tab==='earnings' && earnings && (
          <div>
            <div className="card" style={{ background:'linear-gradient(135deg,#f97316,#ea580c)', color:'white', textAlign:'center', marginBottom:16 }}>
              <p style={{ opacity:0.8, marginBottom:4 }}>รายได้สุทธิ 30 วัน</p>
              <p style={{ fontSize:40, fontWeight:800 }}>฿{Math.round(earnings.summary?.net||0).toLocaleString()}</p>
              <p style={{ opacity:0.8, marginTop:4 }}>🚗 {earnings.summary?.trips||0} เที่ยว</p>
            </div>
            <div className="card">
              <div style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #f1f5f9', fontSize:14 }}>
                <span style={{ color:'#64748b' }}>รายได้รวม</span><span style={{ fontWeight:700 }}>฿{Math.round(earnings.summary?.gross||0).toLocaleString()}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #f1f5f9', fontSize:14 }}>
                <span style={{ color:'#64748b' }}>ค่า commission (15%)</span><span style={{ fontWeight:700, color:'#ef4444' }}>-฿{Math.round(earnings.summary?.fee||0).toLocaleString()}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', fontSize:14 }}>
                <span style={{ color:'#64748b' }}>ยอดค้างจ่าย</span><span style={{ fontWeight:800, color:'#f97316', fontSize:18 }}>฿{Math.round(earnings.pending_payout||0).toLocaleString()}</span>
              </div>
            </div>
            {(earnings.pending_payout||0) >= 100 && (
              <button onClick={async()=>{ const p=prompt('เบอร์ PromptPay:'); if(p) { await driverWebAPI.requestPayout(p); alert('ส่งคำขอแล้ว!'); }}}
                style={{ width:'100%', marginTop:16, padding:14, background:'#f97316', color:'white', border:'none', borderRadius:10, fontSize:16, fontWeight:700, cursor:'pointer' }}>
                💰 ขอรับเงิน ฿{Math.round(earnings.pending_payout).toLocaleString()}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
