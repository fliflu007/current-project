import { Button } from "@/components/ui/button";

import Link from "next/link";

export default function ProductToolbar({
  role,
}: {
  role: "admin" | "staff" | "viewer";
}) {
  return (
    <div className="container mx-auto flex justify-center my-3">
      {role === "admin" && (
        <Link href={"/products/new"}>
          <Button variant="ghost" className="border-2 border-secondary">
            + Create Product
          </Button>
        </Link>
      )}
    </div>
  );
}
