// Nội dung hiển thị bên trong slot @analytics
export default function AnalyticsPage() {
  return (
    <div>
      <p style={{ fontSize: '0.9rem' }}>
        Dữ liệu từ Analytics Slot (Được render độc lập):
      </p>
      {/* Hiển thị chỉ số giả lập */}
      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
        1,234 <span style={{ fontSize: '0.8rem', color: '#10b981' }}>+12%</span>
      </div>
      <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Truy cập trong 24h qua</p>
    </div>
  );
}
