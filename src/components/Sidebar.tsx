'use client'; // Định nghĩa đây là một Client Component để có thể dùng hooks

import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Hook để lấy đường dẫn hiện tại của trình duyệt

// Danh sách các đề mục điều hướng trong ứng dụng
const navigations = [
  { name: 'Home', href: '/' },
  { name: 'Nested Routing', href: '/nested' },
  { name: 'Dynamic Routing', href: '/dynamic' },
  { name: 'Imperative Routing', href: '/imperative' },
  { name: 'Parallel Routing', href: '/parallel' },
  { name: 'Redirecting Routing', href: '/redirect' },
  { name: 'Shallow Routing', href: '/shallow' },
];

export default function Sidebar() {
  const pathname = usePathname(); // Lấy pathname hiện tại (ví dụ: /parallel)

  return (
    <aside className="sidebar">
      <div className="logo">Routing Lab</div>
      <nav className="nav-links">
        {navigations.map((nav) => {
          // Kiểm tra xem link hiện tại có đang được active hay không
          const isActive = pathname === nav.href || (nav.href !== '/' && pathname.startsWith(nav.href));
          return (
            <Link
              key={nav.name}
              href={nav.href}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              {nav.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
