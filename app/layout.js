export const metadata = {
  title: "Projeto Ninja",
  description: "Este é o início de tudo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
