import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Catalog",
  description:
    "Browse our comprehensive catalog of diesel fuel pumps, fuel injection pumps, and components. Find the right OEM parts for Cummins, IVECO, New Holland, and more.",
  openGraph: {
    title: "Product Catalog | Jiujiang Hualing",
    description:
      "Browse our comprehensive catalog of diesel fuel pumps, fuel injection pumps, and components.",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
