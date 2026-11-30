"use client";
import { cn } from "@/lib/utils";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { useMediaQuery } from "@/hook/use-media-query";
import ProductDetails from "./product-details";
import MovementHistoryTable from "./movement-history-table";
import { ProductDetailUI } from "@/app/(dashboard)/products/[id]/type";
import { InventoryMovementDB } from "@/schemas/inventory";

export function ProductViewer({
  productDetail,
  historicalMovements,
  perpage,
  role,
  currentPage,
  totalPages,
  totalMovements,
}: {
  productDetail: ProductDetailUI;
  historicalMovements: InventoryMovementDB[];
  perpage: number;
  role: UserRole;
  currentPage: number;
  totalPages: number;
  totalMovements: number;
}) {
  const [view, setView] = useState<"detail" | "inventory">("detail");
  const isMobile = useMediaQuery("(max-width: 767px)");

  return (
    <div className="">
      {/*"hiddent tab"*/}
      <div className="hidden-tab px-2 py-2">
        <Tabs className="w-100 block md:hidden">
          <TabsList>
            <TabsTrigger
              onClick={() => {
                setView("detail");
              }}
              value="detail"
              className="data-active:bg-primary data-active:text-primary-foreground"
            >
              Detail
            </TabsTrigger>
            <TabsTrigger
              onClick={() => {
                setView("inventory");
              }}
              value="inventory"
              className="data-active:bg-primary data-active:text-primary-foreground"
            >
              Inventory Movement
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="md:flex md:mx-auto max-w-7xl gap-1 md:items-start overflow-visible">
        <div
          className={cn(
            "md:flex-1 shrink-0 min-w-[320px] overflow-visible relative hover:z-20 mr-4",
            isMobile && view !== "detail" && "hidden",
            isMobile && "sm:w-2/3",
            isMobile && "sm:mx-auto",
          )}
        >
          <div className="max-w-[340px] px-2 overflow-visible mx-auto">
            <ProductDetails productDetail={productDetail} role={role} />
          </div>
        </div>
        <div
          className={cn(
            "md:flex-[3] min-w-0",
            isMobile && view !== "inventory" && "hidden",
          )}
        >
          <div className="px-3">
            <MovementHistoryTable
              historicalMovements={historicalMovements}
              perpage={perpage}
              currentPage={currentPage}
              totalPages={totalPages}
              totalMovements={totalMovements}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
