import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Routes, Route, NavLink } from 'react-router-dom';
import { adminAPI } from '../services/api';

// ── Sidebar ─────────────────────────────────────────────────
function Sidebar() {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem('smile_admin'); navigate('/admin/login'); };
  const navStyle = ({ isActive }) => ({
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
    borderRadius: 10, fontWeight: 600, color: isActive ? '#00b900' : '#64748b',
    background: isActive ? '#e8fce8' : 'transparent', marginBottom: 4,
  });
  return (
    <div style={{ width: 220, background: 'white', borderRight: '1px solid #e2e8f0', minHeight: '100vh', padding: 20, flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
        <span style={{ fontSize: 28 }}>😊</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, color: '#00b900' }}>SMILE</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Admin Panel</div>
        </div>
      </div>
      <NavLink to="/admin"         end style={navStyle}>📊 ภาพรวม</NavLink>
      <NavLink to="/admin/bookings"    style={navStyle}>📋 การจอง</NavLink>
      <NavLink to="/admin/drivers"     style={navStyle}>🚗 คนขับ</NavLink>
      <NavLink to="/admin/payouts"     style={navStyle}>💰 จ่ายเงิน</NavLink>
      <NavLink to="/admin/map"         style={navStyle}>🗺️ แผนที่</NavLink>
      <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: '1px solid #e2e8f0', marginTop: 32 }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: '#64748b', fontSize: 14 }}>🏠 หน้าหลัก</a>
        <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: '#ef4444', background: 'none', border: 'none', width: '100%', fontSize: 14, fontWeight: 600 }}>
          🚪 ออกจากระบบ
        </button>
      </div>
    </div>
  );
}

// ── Overview ─────────────────────────────────────────────────
function Overview() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    adminAPI.getBookings({ limit: 10 })
      .then(r => setBookings(r.data?.bookings || r.data || []))
      .catch(() => {});
  }, []);

  const statusColor = s => ({ completed:'badge-green', confirmed:'badge-blue', pending:'badge-yellow', cancelled:'badge-red' }[s] || 'badge-gray');
  const statusLabel = s => ({ completed:'เสร็จแล้ว', confirmed:'ยืนยันแล้ว', pending:'รอดำเนินการ', cancelled:'ยกเลิก' }[s] || s);

  const today = bookings.filter(b => b.created_at?.startsWith(new Date().toISOString().slice(0,10)));
  const revenue = today.filter(b => b.payment_status === 'paid').reduce((s,b) => s + Number(b.estimated_total||0), 0);

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>📊 ภาพรวมวันนี้</h1>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { label: 'การจองวันนี้', value: today.length, icon: '📋', color: '#3b82f6' },
          { label: 'รายได้วันนี้',  value: `฿${revenue.toLocaleString()}`, icon: '💰', color: '#00b900' },
          { label: 'รอดำเนินการ',  value: today.filter(b=>b.status==='pending').length, icon: '⏳', color: '#f97316' },
          { label: 'เสร็จแล้ว',    value: today.filter(b=>b.status==='completed').length, icon: '✅', color: '#8b5cf6' },
        ].map(s => (
          <div key={s.label} className="card" style={{ borderLeft: `4px solid ${s.color}` }}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, margin: '8px 0 4px' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontWeight: 700, fontSize: 18 }}>การจองล่าสุด</h2>
          <a href="/admin/bookings" style={{ color: '#00b900', fontSize: 14, fontWeight: 600 }}>ดูทั้งหมด →</a>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['#','ลูกค้า','ต้นทาง','ปลายทาง','สถานะ','ราคา'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#94a3b8', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.slice(0,8).map(b => (
              <tr key={b.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                <td style={{ padding: '10px 12px', fontWeight: 600, color: '#00b900' }}>{b.booking_number}</td>
                <td style={{ padding: '10px 12px' }}>{b.user_name || b.user_id?.slice(0,8)}</td>
                <td style={{ padding: '10px 12px', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.pickup_address}</td>
                <td style={{ padding: '10px 12px', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.dropoff_address}</td>
                <td style={{ padding: '10px 12px' }}><span className={`badge ${statusColor(b.status)}`}>{statusLabel(b.status)}</span></td>
                <td style={{ padding: '10px 12px', fontWeight: 600 }}>฿{Number(b.estimated_total||0).toLocaleString()}</td>
              </tr>
            ))}
            {bookings.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>ยังไม่มีข้อมูล</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Bookings ─────────────────────────────────────────────────
function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    adminAPI.getBookings(filter !== 'all' ? { status: filter } : {})
      .then(r => setBookings(r.data?.bookings || r.data || []))
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t); }, [load]);

  const statusColor = s => ({ completed:'badge-green', confirmed:'badge-blue', pending:'badge-yellow', cancelled:'badge-red', unmatched:'badge-gray' }[s] || 'badge-gray');
  const statusLabel = s => ({ completed:'เสร็จแล้ว', confirmed:'ยืนยันแล้ว', pending:'รอดำเนินการ', cancelled:'ยกเลิก', unmatched:'รอคนขับ' }[s] || s);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>📋 การจองทั้งหมด</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          {['all','pending','confirmed','completed','cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '7px 16px', borderRadius: 8, border: '2px solid', fontWeight: 600, fontSize: 13, cursor: 'pointer',
                borderColor: filter===s ? '#00b900' : '#e2e8f0',
                background: filter===s ? '#00b900' : 'white',
                color: filter===s ? 'white' : '#64748b' }}>
              {({ all:'ทั้งหมด', pending:'รอดำเนินการ', confirmed:'ยืนยัน', completed:'เสร็จ', cancelled:'ยกเลิก' })[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        {loading ? <div style={{ textAlign: 'center', padding: 48, color: '#94a3b8' }}>⏳ กำลังโหลด...</div> : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                {['#','วันที่','ลูกค้า','ต้นทาง → ปลายทาง','ประเภทรถ','การชำระ','สถานะ','ราคา'].map(h => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: '#94a3b8', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '12px', fontWeight: 700, color: '#00b900' }}>{b.booking_number}</td>
                  <td style={{ padding: '12px', fontSize: 13, color: '#64748b' }}>
                    {new Date(b.created_at).toLocaleDateString('th-TH', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })}
                  </td>
                  <td style={{ padding: '12px' }}>{b.user_name || '-'}</td>
                  <td style={{ padding: '12px', maxWidth: 220 }}>
                    <div style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>📍 {b.pickup_address}</div>
                    <div style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', color:'#64748b', fontSize:13 }}>🏥 {b.dropoff_address}</div>
                  </td>
                  <td style={{ padding: '12px' }}>{b.car_type}</td>
                  <td style={{ padding: '12px' }}>
                    <span className={`badge ${b.payment_status==='paid' ? 'badge-green' : 'badge-yellow'}`}>
                      {b.payment_status==='paid' ? '✅ จ่ายแล้ว' : '⏳ รอชำระ'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}><span className={`badge ${statusColor(b.status)}`}>{statusLabel(b.status)}</span></td>
                  <td style={{ padding: '12px', fontWeight: 700 }}>฿{Number(b.estimated_total||0).toLocaleString()}</td>
                </tr>
              ))}
              {bookings.length===0 && <tr><td colSpan={8} style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>ไม่มีรายการ</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ── Drivers ──────────────────────────────────────────────────
function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [filter, setFilter]   = useState('all');
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    adminAPI.getDrivers(filter !== 'all' ? { status: filter } : {})
      .then(r => setDrivers(r.data?.drivers || r.data || []))
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const approve = async (id) => {
    await adminAPI.approveDriver(id);
    load();
  };
  const reject = async (id) => {
    const reason = prompt('เหตุผลที่ปฏิเสธ:');
    if (!reason) return;
    await adminAPI.rejectDriver(id, reason);
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>🚗 จัดการคนขับ</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          {['all','pending','active','rejected'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '7px 16px', borderRadius: 8, border: '2px solid', fontWeight: 600, fontSize: 13, cursor: 'pointer',
                borderColor: filter===s ? '#00b900' : '#e2e8f0',
                background: filter===s ? '#00b900' : 'white',
                color: filter===s ? 'white' : '#64748b' }}>
              {({ all:'ทั้งหมด', pending:'รอตรวจ', active:'ใช้งาน', rejected:'ปฏิเสธ' })[s]}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {loading && <div style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>⏳ กำลังโหลด...</div>}
        {!loading && drivers.map(d => (
          <div key={d.id} className="card" style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ width:56, height:56, background:'#e8fce8', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, flexShrink:0 }}>🚗</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:16 }}>{d.name}</div>
              <div style={{ color:'#64748b', fontSize:13 }}>📞 {d.phone} · 🚘 {d.car_type} · {d.car_plate}</div>
              {d.car_model && <div style={{ color:'#94a3b8', fontSize:12 }}>{d.car_model} · {d.car_color}</div>}
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ marginBottom:8 }}>
                <span className={`badge ${{ active:'badge-green', pending:'badge-yellow', rejected:'badge-red' }[d.status] || 'badge-gray'}`}>
                  {({ active:'✅ ใช้งาน', pending:'⏳ รอตรวจ', rejected:'❌ ปฏิเสธ' })[d.status] || d.status}
                </span>
              </div>
              {d.is_online && <span className="badge badge-green" style={{ marginRight:6 }}>🟢 ออนไลน์</span>}
              {d.rating > 0 && <span style={{ color:'#f59e0b', fontWeight:600, fontSize:14 }}>⭐ {Number(d.rating).toFixed(1)}</span>}
            </div>
            {d.status === 'pending' && (
              <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                <button onClick={() => approve(d.id)} className="btn btn-green" style={{ fontSize:13, padding:'8px 16px' }}>✅ อนุมัติ</button>
                <button onClick={() => reject(d.id)}  className="btn btn-red"   style={{ fontSize:13, padding:'8px 16px' }}>❌ ปฏิเสธ</button>
              </div>
            )}
          </div>
        ))}
        {!loading && drivers.length===0 && <div style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>ไม่มีรายการ</div>}
      </div>
    </div>
  );
}

// ── Payouts ───────────────────────────────────────────────────
function Payouts() {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminAPI.getPayouts()
      .then(r => setPayouts(r.data?.payouts || r.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const confirm = async (id) => {
    await adminAPI.confirmPayout(id);
    load();
  };

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>💰 จัดการจ่ายเงิน</h1>
      <div style={{ display:'grid', gap:16 }}>
        {loading && <div style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>⏳ กำลังโหลด...</div>}
        {!loading && payouts.map(p => (
          <div key={p.id} className="card" style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700 }}>{p.driver_name || 'คนขับ'}</div>
              <div style={{ color:'#64748b', fontSize:13 }}>📱 PromptPay: {p.promptpay_id}</div>
              <div style={{ color:'#94a3b8', fontSize:12 }}>
                {new Date(p.created_at).toLocaleDateString('th-TH')} · {p.trips_count} เที่ยว
              </div>
            </div>
            <div style={{ fontSize:24, fontWeight:800, color:'#00b900' }}>฿{Number(p.amount).toLocaleString()}</div>
            <div>
              <span className={`badge ${{ paid:'badge-green', pending:'badge-yellow', cancelled:'badge-red' }[p.status]}`}>
                {({ paid:'โอนแล้ว', pending:'รอโอน', cancelled:'ยกเลิก' })[p.status]}
              </span>
            </div>
            {p.status === 'pending' && (
              <button onClick={() => confirm(p.id)} className="btn btn-green" style={{ fontSize:13 }}>✅ ยืนยันโอนแล้ว</button>
            )}
          </div>
        ))}
        {!loading && payouts.length===0 && <div style={{ textAlign:'center', padding:48, color:'#94a3b8' }}>ยังไม่มีรายการขอรับเงิน</div>}
      </div>
    </div>
  );
}

// ── Map ───────────────────────────────────────────────────────
function MapView() {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>🗺️ แผนที่ติดตามรถ</h1>
      <div className="card" style={{ textAlign:'center', padding:60, color:'#94a3b8' }}>
        <div style={{ fontSize:64, marginBottom:16 }}>🗺️</div>
        <p style={{ fontSize:18 }}>Real-time tracking map</p>
        <p style={{ fontSize:14, marginTop:8 }}>ติดตามตำแหน่งคนขับทั้งหมดแบบ real-time</p>
        <p style={{ fontSize:13, marginTop:20, color:'#cbd5e1' }}>* ต้องมีคนขับออนไลน์จึงจะแสดงผล</p>
      </div>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────
export default function AdminDashboard() {
  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      <Sidebar />
      <div style={{ flex:1, padding:32, background:'#f8fafc', overflowY:'auto' }}>
        <Routes>
          <Route index        element={<Overview />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="drivers"  element={<Drivers />} />
          <Route path="payouts"  element={<Payouts />} />
          <Route path="map"      element={<MapView />} />
        </Routes>
      </div>
    </div>
  );
}
