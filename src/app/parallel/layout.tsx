// Parallel Layout xử lý việc hiển thị nhiều trang (slots) đồng thời
export default function ParallelLayout({
  children,   // Slot mặc định (page.tsx của /parallel)
  analytics,  // Slot @analytics
  team,       // Slot @team
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div className="card">
      <h2>Parallel Routing</h2>
      <p>
        Parallel Routing cho phép bạn hiển thị nhiều trang đồng thời trong cùng một layout.
        Đây là kỹ thuật mạnh mẽ để xây dựng các Dashboard phức tạp.
      </p>
      
      {/* Hiển thị slot chính (children) */}
      {children}

      {/* Container cho các slot song song */}
      <div className="slots-container">
        <div className="slot">
          <h3 style={{ borderBottom: '1px solid var(--panel-border)', paddingBottom: '10px', marginBottom: '15px' }}>
            @analytics Slot
          </h3>
          {analytics}
        </div>
        <div className="slot">
          <h3 style={{ borderBottom: '1px solid var(--panel-border)', paddingBottom: '10px', marginBottom: '15px' }}>
            @team Slot
          </h3>
          {team}
        </div>
      </div>
    </div>
  );
}
