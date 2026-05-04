import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Jiujiang Hualing's international sales team. Send us your OEM numbers and get a competitive quote within 24 hours.",
  openGraph: {
    title: "Contact Us | Jiujiang Hualing",
    description:
      "Get in touch with Jiujiang Hualing's international sales team for diesel fuel system components.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
