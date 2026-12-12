import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OWN IT INDIA | The India we want begins with us",
  description:
    "An independent, citizen-led initiative working to promote responsible citizenship and inspire positive behavioural change. Viksit Bharat begins with Viksit Nagrik.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full w-full overflow-x-hidden bg-[#0d1a15] text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
