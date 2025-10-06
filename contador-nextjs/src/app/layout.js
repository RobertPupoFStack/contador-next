export const metadata = {
  title: "Contador Next.js",
  description: "Projeto modelo de contador básico com Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
