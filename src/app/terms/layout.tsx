import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Jiujiang Hualing Co., Ltd. — diesel fuel injection systems manufacturer. B2B website use, quotations, orders, compliance, and contact information.",
  openGraph: {
    title: "Terms of Service | Jiujiang Hualing",
    description:
      "Terms governing use of the Hualing website and B2B services for diesel fuel system components.",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
