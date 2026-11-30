import ProductPagination from "./product-pagination";
import ProductSearch from "./product-search";
import BarcodeScannerButton from "./barcode-scanner-button";

type ProductUtilityBarProps = {
  currentPage: number;
  lastPage: number;
};

export default function ProductUtilityBar({
  currentPage,
  lastPage,
}: ProductUtilityBarProps) {
  return (
    <div className="container px-3 mx-auto grid grid-cols-1 items-center justify-items-start gap-3 py-3 sm:grid-cols-2 sm:justify-items-stretch sm:px-0">
      <div className="flex items-center justify-between gap-2 sm:justify-start  w-full">
        <ProductSearch />
        <BarcodeScannerButton />
      </div>
      <ProductPagination currentPage={currentPage} lastPage={lastPage} />
    </div>
  );
}
