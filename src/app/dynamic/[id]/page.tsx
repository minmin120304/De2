export default async function DynamicItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="card">
      <h2>Item Detail</h2>
      <p>Bạn đang xem sản phẩm có ID là:</p>
      <h1 style={{ color: 'var(--accent-secondary)' }}>{id}</h1>
      <p>ID này được lấy động từ URL thông qua tham số `params`.</p>
      <div className="code-block">
        // Page code:<br/>
        export default function Page(&#123; params &#125;) &#123; ... &#125;
      </div>
      <a href="/dynamic" className="btn btn-primary">Quay lại danh sách</a>
    </div>
  );
}
