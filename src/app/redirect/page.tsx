import { redirect } from 'next/navigation'; // Import hàm redirect cho Server Side

export default function RedirectPage() {
  // Server Action để thực hiện chuyển hướng từ Server
  async function handleServerRedirect(formData: FormData) {
    'use server'; // Đánh dấu đây là mã chạy trên Server
    // Giả lập logic kiểm tra: nếu thành công thì chuyển hướng
    redirect('/'); // Điều hướng về trang chủ
  }

  return (
    <div className="card">
      <h2>Redirecting Routing</h2>
      <p>
        Next.js hỗ trợ cả redirect ở phía Server (Server Actions, Middleware, Server Components) và phía Client.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Điều hướng phía Client (Client-side) */}
        <div className="slot">
          <h3>Client-side Redirect</h3>
          <p>Sử dụng `router.push()` hoặc Link / thẻ a.</p>
          <a href="/" className="btn btn-primary">Về Home (Client)</a>
        </div>
        
        {/* Điều hướng phía Server (Server-side) */}
        <div className="slot">
          <h3>Server-side Redirect</h3>
          <p>Sử dụng hàm `redirect()` trong Server Actions.</p>
          <form action={handleServerRedirect}>
            <button type="submit" className="btn btn-primary" style={{ background: 'var(--accent-secondary)' }}>
              Redirect via Server Action
            </button>
          </form>
        </div>
      </div>

      {/* Code hướng dẫn minh họa */}
      <div className="code-block">
        // Server side<br/>
        import &#123; redirect &#125; from 'next/navigation';<br/>
        redirect('/');
      </div>
    </div>
  );
}
