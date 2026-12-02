import "./globals.css";
import { ProgressProvider } from "../hooks/useReadingProgress";

export const metadata = {
  title: "A Bíblia em 31 dias",
  description: "Leia a Bíblia inteira em ordem cronológica, em 31 dias, marcando cada trecho conforme avança.",
};

export const viewport = { themeColor: "#4E4F3D" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
