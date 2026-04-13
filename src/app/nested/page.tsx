// Trang chính bên trong thư mục /nested
export default function NestedPage() {
  return (
    <div className="card">
      <h2>Nested Routing</h2>
      <p>
        Nested Routing cho phép bạn lồng các trang và layout vào nhau. Layout của cha sẽ bao bọc nội dung của con.
      </p>
      <p>
        Hãy click vào nút "Sub Route" ở trên để thấy layout này không bị reload, chỉ có nội dung con thay đổi.
      </p>
      {/* Giải thích cấu trúc file để minh họa tính chất lồng nhau */}
      <div className="code-block">
        src/app/nested/layout.tsx (Parent Layout)<br/>
        src/app/nested/page.tsx (Child Page)<br/>
        src/app/nested/sub/page.tsx (Sub-Child Page)
      </div>
    </div>
  );
}
