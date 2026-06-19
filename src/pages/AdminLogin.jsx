import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const correct = import.meta.env.VITE_ADMIN_PASSWORD || 'admin1234';
    if (password === correct) {
      localStorage.setItem('smile_admin', 'true');
      navigate('/admin');
    } else {
      setError('รหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#00b900,#006600)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: 'white', borderRadius: 24, padding: 40, width: '100%', maxWidth: 400, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 56 }}>😊</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b' }}>SMILE SERVICE</h1>
          <p style={{ color: '#64748b', marginTop: 4 }}>Admin Dashboard</p>
        </div>
        <form onSubmit={handleLogin}>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#374151' }}>รหัสผ่าน Admin</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="ใส่รหัสผ่าน"
            style={{ width: '100%', padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 16, outline: 'none', marginBottom: 12 }}
            autoFocus
          />
          {error && <p style={{ color: '#ef4444', fontSize: 14, marginBottom: 12 }}>{error}</p>}
          <button type="submit" style={{ width: '100%', padding: '14px', background: '#00b900', color: 'white', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700 }}>
            เข้าสู่ระบบ
          </button>
        </form>
        <a href="/" style={{ display: 'block', textAlign: 'center', marginTop: 20, color: '#64748b', fontSize: 14 }}>← กลับหน้าหลัก</a>
      </div>
    </div>
  );
}
