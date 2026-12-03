import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROTA DA OBRA 360° | Gestão Estratégica na Construção Civil",
  description: "Orientação e gestão para empreiteiros, engenheiros e profissionais da construção civil. Diagnóstico e gestão de obras.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
