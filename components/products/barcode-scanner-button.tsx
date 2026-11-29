"use client";

import { useState, useRef, useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ScanBarcode, X } from "lucide-react";

export default function BarcodeScannerButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [manual, setManual] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const navigatingRef = useRef(false);

  async function lookup(code: string) {
    if (navigatingRef.current) return;
    const trimmed = code.trim();
    if (!trimmed) return;
    setStatus("Looking up...");
    try {
      const res = await fetch(
        `/api/product/by-barcode?barcode=${encodeURIComponent(trimmed)}`,
      );
      const json = await res.json();
      if (!res.ok || !json?.data?.product) {
        setStatus("Product not found");
        return;
      }
      navigatingRef.current = true;
      setOpen(false);
      router.push(`/products/${json.data.product.id}`);
    } catch {
      setStatus("Lookup failed");
    }
  }

  useEffect(() => {
    if (!open) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setScanning(false);
      setStatus(null);
      navigatingRef.current = false;
      return;
    }

    let scanner: Html5Qrcode | null = null;
    async function startScanner() {
      const regionId = "barcode-scanner-region";
      try {
        scanner = new Html5Qrcode(regionId);
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            if (navigatingRef.current) return;
            lookup(decodedText);
          },
          () => {
            // ignore per-frame errors
          },
        );
        setScanning(true);
        setStatus(null);
      } catch (e) {
        setStatus("Camera permission denied or unavailable");
      }
    }
    startScanner();
    return () => {
      if (scanner) {
        scanner.stop().catch(() => {}).finally(() => scanner?.clear());
      }
    };
  }, [open]);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <ScanBarcode className="mr-1 size-4" /> Scan Barcode
      </Button>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="my-10 flex justify-center">
              <div className="w-full max-w-xl">
                <Card className="shadow-xl w-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-bold">
                        SCAN BARCODE
                      </CardTitle>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="text-muted-foreground hover:text-foreground"
                        aria-label="Close"
                      >
                        <X className="size-5" />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <FieldGroup>
                      <Field>
                        <div
                          id="barcode-scanner-region"
                          className="h-48 w-full overflow-hidden rounded-md bg-black"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="manual-barcode">
                          Manual barcode entry
                        </FieldLabel>
                        <Input
                          id="manual-barcode"
                          autoComplete="off"
                          value={manual}
                          onChange={(e) => setManual(e.target.value)}
                          placeholder="Manual barcode entry"
                        />
                      </Field>
                      <Field>
                        {status && (
                          <p className="text-sm text-muted-foreground">{status}</p>
                        )}
                      </Field>
                      <Field>
                        <Button
                          className="py-5 font-bold"
                          type="button"
                          onClick={() => lookup(manual)}
                        >
                          Find
                        </Button>
                      </Field>
                    </FieldGroup>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
