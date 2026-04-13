// Nội dung hiển thị bên trong slot @team
export default function TeamPage() {
  return (
    <div>
      <p style={{ fontSize: '0.9rem' }}>
        Các thành viên đang online (Render song song):
      </p>
      {/* Danh sách thành viên giả lập */}
      <ul style={{ listStyle: 'none', marginTop: '10px' }}>
        <li style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></div>
          <span>Minh Tuấn (Admin)</span>
        </li>
        <li style={{ marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></div>
          <span>Hoàng Long (Design)</span>
        </li>
      </ul>
    </div>
  );
}
