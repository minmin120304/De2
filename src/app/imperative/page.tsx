'use client'; // Đây là Client Component mới có thể dùng hook useRouter

import { useRouter } from 'next/navigation'; // Hook dùng để điều hướng bằng mã lệnh

export default function ImperativeRouting() {
  const router = useRouter(); // Khởi tạo router

  // Hàm xử lý điều hướng khi nhấn nút
  const handleNavigate = (path: string) => {
    // Điều hướng bằng code (Imperative) thay vì thẻ Link truyền thống
    router.push(path);
  };

  return (
    <div className="card">
      <h2>Imperative Routing</h2>
      <p>
        Imperative Routing là việc điều hướng người dùng thông qua mã lệnh (code) thay vì thẻ `Link`.
        Chúng ta sử dụng hook `useRouter()` trong Client Components.
      </p>
      
      <div style={{ display: 'flex', gap: '15px' }}>
        {/* Nút điều hướng đơn giản */}
        <button 
          className="btn btn-primary" 
          onClick={() => handleNavigate('/')}
        >
          Về Trang Chủ (JS push)
        </button>
        
        {/* Nút điều hướng có kèm theo logic xử lý (xác nhận) */}
        <button 
          className="btn btn-primary" 
          style={{ background: 'var(--accent-secondary)' }}
          onClick={() => {
            if(confirm('Bạn có chắc muốn đi tới Dynamic Routing?')) {
              handleNavigate('/dynamic');
            }
          }}
        >
          Đi tới Dynamic (Có xác nhận)
        </button>
      </div>

      {/* Hiển thị mã nguồn mẫu */}
      <div className="code-block">
        const router = useRouter();<br/>
        router.push('/path');
      </div>
    </div>
  );
}
