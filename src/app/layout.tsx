// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "sonner";

// const inter = Inter({
//   subsets: ["latin"],

//   variable: "--font-inter",
// });

// export const metadata: Metadata = {
//   title: "BORUF DIGITIZATION | Digital Transformation Solutions",

//   description:
//     "BORUF DIGITIZATION provides digital transformation solutions through software products, AI, and emerging technologies.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={`${inter.variable}`}>
//         {children}
//         <Toaster position="top-right" />
//       </body>
//     </html>
//   );
// }



// src/app/layout.tsx
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}