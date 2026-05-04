import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quote List",
  description:
    "Review your selected products and submit a quote request to Jiujiang Hualing.",
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
