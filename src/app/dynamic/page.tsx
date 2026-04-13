import Link from 'next/link';

// Trang danh sách cho Dynamic Routing
export default function DynamicOverview() {
  // Dữ liệu giả lập cho danh sách các sản phẩm (mô phỏng dữ liệu từ DB)
  const items = [
    { id: 'iphone-15', name: 'iPhone 15' },
    { id: 'macbook-pro', name: 'MacBook Pro' },
    { id: 'airpods-max', name: 'AirPods Max' },
  ];

  return (
    <div className="card">
      <h2>Dynamic Routing</h2>
      <p>
        Dynamic Routing sử dụng các dấu ngoặc vuông `[id]` để bắt giữ các tham số từ URL.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Render danh sách các link điều hướng động */}
        {items.map((item) => (
          <Link key={item.id} href={`/dynamic/${item.id}`} className="btn btn-primary" style={{ justifyContent: 'space-between' }}>
            <span>{item.name}</span>
            <code style={{ fontSize: '0.7rem', opacity: 0.7 }}>/dynamic/{item.id}</code>
          </Link>
        ))}
      </div>
    </div>
  );
}
