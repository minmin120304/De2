'use client'; // Bắt buộc dùng Client Component cho Shallow Routing

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { Suspense } from 'react'; // Dùng Suspense để bọc phần sử dụng searchParams

function SearchInput() {
  const searchParams = useSearchParams(); // Lấy các tham số từ URL hiện tại
  const pathname = usePathname(); // Lấy đường dẫn hiện tại (không bao gồm query)
  const { replace } = useRouter(); // Dùng hàm replace để cập nhật URL mà không lưu vào lịch sử nếu cần

  // Hàm xử lý khi người dùng nhập vào ô tìm kiếm
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('q', term); // Cập nhật tham số q với giá trị nhập vào
    } else {
      params.delete('q'); // Xóa tham số q nếu ô nhập trống
    }
    // Cập nhật URL một cách "nông" (shallow), không load lại toàn bộ component tree
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="card">
      <h2>Shallow Routing (Client-side URL Update)</h2>
      <p>
        Shallow routing giúp thay đổi URL mà không cần fetch lại data hoặc reload component tree.
        Trong App Router, điều này thường được dùng cho các bộ lọc (filters) và tìm kiếm.
      </p>

      {/* Ô nhập liệu tìm kiếm */}
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm..."
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get('q')?.toString()}
        style={{
          width: '100%',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid var(--glass-border)',
          background: 'rgba(255,255,255,0.05)',
          color: 'white',
          fontSize: '1rem',
          outline: 'none'
        }}
      />

      {/* Hiển thị tham số hiện tại để kiểm chứng */}
      <div style={{ marginTop: '20px' }}>
        <p>Tham số hiện tại: <code style={{ color: 'var(--accent-primary)' }}>?q={searchParams.get('q') || ''}</code></p>
      </div>

      {/* Code snippet giải thích cách dùng */}
      <div className="code-block">
        {/* Sử dụng window.history.pushState hoặc useRouter.replace để cập nhật URL nông<br/> */}
        const params = new URLSearchParams();<br />
        params.set('q', term);<br />
        router.replace(`$&#123;pathname&#125;?$&#123;params&#125;`);
      </div>
    </div>
  );
}

// Component chính bao bọc SearchInput bằng Suspense để tránh lỗi khi render
export default function ShallowPage() {
  return (
    <Suspense fallback={<div>Đang tải bộ lọc...</div>}>
      <SearchInput />
    </Suspense>
  );
}
