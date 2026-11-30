"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { StockMovementDialog } from "./stock-movement-dialog";
import ProductImageGallery from "./product-image-gallery";

export type ProductCardType = {
  id: string;
  companyId: string;
  createdAt: Date;
  name: string;
  description: string | null;
  quantity: string;
  images: {
    url: string;
    isPrimary: boolean;
  }[];
};

export default function ProductCard({
  product,
  role,
}: {
  product: ProductCardType;
  role: "admin" | "staff" | "viewer";
}) {
  const primaryImage = product.images.find((image) => image.isPrimary);
  const router = useRouter();

  function sendToDetails(e: React.MouseEvent<HTMLDivElement>) {
    e.stopPropagation();
    router.push(`/products/${product.id}`);
  }

  return (
    <div onClick={sendToDetails} className="">
      <Card className="w-full px-3 sm:px-6 py-3 flex flex-col min-[600px]:flex-row items-stretch min-[600px]:items-center justify-between gap-4 rounded-none min-[600px]:rounded-xl bg-gray-50 shadow-sm transition-shadow duration-200 hover:shadow-[0_8px_25px_rgba(0,0,0,0.30)]">
        {" "}
        <div className="flex min-w-0 flex-row items-center gap-3 sm:gap-4">
          <ProductImageGallery product={product} />

          <div className="min-w-0">
            <CardTitle className="flex flex-col gap-1 mb-2">
              <span className="text-xs font-normal text-muted-foreground">
                Product Name:
              </span>
              <span className="line-clamp-2 min-h-12 text-base font-semibold wrap-break-word">
                {product.name}
              </span>
            </CardTitle>

            <CardDescription className="flex flex-col gap-1">
              <span className="text-xs font-normal text-muted-foreground">
                Details:
              </span>
              <span className="text-sm font-medium text-foreground break-words">
                {product.description || "No description available."}
              </span>
            </CardDescription>
          </div>
        </div>
        <div className="flex flex-row items-center justify-between min-[600px]:justify-end gap-3 sm:gap-4 shrink-0">
          <p className="whitespace-nowrap text-sm font-medium">
            Stock: {product.quantity}
          </p>

          <div className="flex flex-row min-[600px]:flex-col gap-2">
            {role !== "viewer" && (
              <>
                <StockMovementDialog product={product} type="IN" />
                <StockMovementDialog product={product} type="OUT" />
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
