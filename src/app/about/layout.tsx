import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Jiujiang Hualing Co., Ltd. — a professional manufacturer of diesel fuel injection systems since 2020, serving 30+ countries worldwide.",
  openGraph: {
    title: "About Us | Jiujiang Hualing",
    description:
      "Learn about Jiujiang Hualing Co., Ltd. — a professional manufacturer of diesel fuel injection systems since 2020.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
