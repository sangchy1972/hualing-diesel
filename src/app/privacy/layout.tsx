import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Jiujiang Hualing Co., Ltd. — how we collect, use, and protect personal data for B2B diesel fuel injection parts customers.",
  openGraph: {
    title: "Privacy Policy | Jiujiang Hualing",
    description:
      "Privacy practices for the Hualing website, inquiries, and quote requests.",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
