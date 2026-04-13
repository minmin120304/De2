import type { Metadata } from "next";
import "./globals.css"; // Nhập các thiết lập CSS toàn cầu
import Sidebar from "@/components/Sidebar"; // Import component Sidebar để hiển thị menu điều hướng

// Cấu hình Metadata cho toàn bộ ứng dụng (SEO)
export const metadata: Metadata = {
  title: "Next.js Routing Lab",
  description: "A premium comparison of Next.js routing patterns",
};

// RootLayout là layout bao ngoài cùng của toàn bộ ứng dụng
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Next.js Routing Lab</title>
      </head>
      <body>
        <div className="layout-container">
          {/* Sidebar cố định bên trái */}
          <Sidebar />
          {/* Nội dung chính thay đổi theo từng route */}
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
