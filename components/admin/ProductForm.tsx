"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { extractProductImages } from "@/lib/supabase";

interface ProductFormData {
  name: string;
  price: number | string; // in rupees for UI
  category: "clothing" | "accessories" | "home" | "care";
  stock: number | string;
  description: string;
  images: string[];
}

interface ProductFormProps {
  mode: "new" | "edit";
  productId?: string;
  initialData?: {
    name?: string;
    price?: number; // can be in paise or rupees
    category?: string;
    stock?: number;
    description?: string;
    image_url?: string | null;
    images?: string[] | null;
  };
}

export default function ProductForm({
  mode,
  productId,
  initialData,
}: ProductFormProps) {
  const router = useRouter();

  // If editing and price was in paise (e.g. >= 1000 and integer), convert to rupees for display
  const initialRupees =
    initialData?.price !== undefined
      ? initialData.price > 500 && initialData.price % 100 === 0
        ? Math.round(initialData.price / 100)
        : initialData.price
      : "";

  const initialImages = extractProductImages(
    initialData?.image_url,
    initialData?.images
  );

  const [formData, setFormData] = useState<ProductFormData>({
    name: initialData?.name || "",
    price: initialRupees,
    category: (initialData?.category as ProductFormData["category"]) || "home",
    stock: initialData?.stock !== undefined ? initialData.stock : 10,
    description: initialData?.description || "",
    images: initialImages,
  });

  const [urlInput, setUrlInput] = useState("");
  const [failedPreviews, setFailedPreviews] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);

  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const appendImages = useCallback((urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      images: extractProductImages(null, [...prev.images, ...urls]),
    }));
  }, []);

  // ─── Multi-Image Upload ──────────────────────────────────
  const uploadFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList);
      if (files.length === 0) return;

      const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif",
        "image/gif",
      ];

      const validFiles: File[] = [];
      for (const file of files) {
        if (!allowed.includes(file.type)) {
          toast.error(`${file.name}: Only JPEG, PNG, WebP, AVIF, and GIF allowed.`);
          continue;
        }
        if (file.size > 10 * 1024 * 1024) {
          toast.error(
            `${file.name}: Too large (${(file.size / 1024 / 1024).toFixed(1)} MB, max 10 MB).`
          );
          continue;
        }
        validFiles.push(file);
      }

      if (validFiles.length === 0) return;

      setUploading(true);
      setUploadProgress(10);
      const toastId = "upload-img";
      toast.loading(
        validFiles.length === 1
          ? "Uploading image..."
          : `Uploading ${validFiles.length} images...`,
        { id: toastId }
      );

      const uploadedUrls: string[] = [];
      let failedCount = 0;

      try {
        for (let i = 0; i < validFiles.length; i++) {
          const file = validFiles[i];
          const body = new FormData();
          body.append("file", file);

          const res = await fetch("/api/admin/upload", {
            method: "POST",
            body,
          });

          if (!res.ok) {
            failedCount++;
            const data = await res.json().catch(() => ({}));
            toast.error(`${file.name}: ${data.error || `Upload failed (${res.status})`}`);
          } else {
            const data = await res.json();
            if (data.url) {
              uploadedUrls.push(data.url);
            }
          }

          setUploadProgress(Math.round(((i + 1) / validFiles.length) * 100));
        }

        if (uploadedUrls.length > 0) {
          appendImages(uploadedUrls);
          toast.success(
            failedCount > 0
              ? `Uploaded ${uploadedUrls.length} image(s) (${failedCount} failed)`
              : uploadedUrls.length === 1
              ? "Image uploaded!"
              : `${uploadedUrls.length} images uploaded!`,
            { id: toastId }
          );
        } else {
          toast.error("No images could be uploaded.", { id: toastId });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Upload failed";
        toast.error(msg, { id: toastId });
      } finally {
        setUploading(false);
        setTimeout(() => setUploadProgress(0), 500);
      }
    },
    [appendImages]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadFiles(e.target.files);
    }
    e.target.value = "";
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragOver(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        uploadFiles(e.dataTransfer.files);
      }
    },
    [uploadFiles]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  };

  // ─── Image List Controls ─────────────────────────────────
  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (formData.images.includes(trimmed)) {
      toast("That image URL is already added.");
      setUrlInput("");
      return;
    }
    appendImages([trimmed]);
    setUrlInput("");
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    setFormData((prev) => {
      if (
        toIndex < 0 ||
        toIndex >= prev.images.length ||
        fromIndex === toIndex
      ) {
        return prev;
      }
      const updated = [...prev.images];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return { ...prev, images: updated };
    });
  };

  const setAsCover = (index: number) => {
    moveImage(index, 0);
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // ─── Form Submit ─────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError(null);

    if (!formData.name.trim()) {
      setInlineError("Product Name is required.");
      return;
    }

    const numPrice = Number(formData.price);
    if (isNaN(numPrice) || numPrice <= 0) {
      setInlineError("Please enter a valid price in ₹ greater than 0.");
      return;
    }

    const numStock = parseInt(String(formData.stock), 10);
    if (isNaN(numStock) || numStock < 0) {
      setInlineError("Stock must be 0 or a positive integer.");
      return;
    }

    // Include any URL left in the manual input box so it is not lost on save
    const pendingUrl = urlInput.trim();
    const finalImages = pendingUrl
      ? extractProductImages(null, [...formData.images, pendingUrl])
      : formData.images;

    setSaving(true);

    try {
      const url =
        mode === "new"
          ? "/api/admin/products"
          : `/api/admin/products/${productId}`;

      const method = mode === "new" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          price: numPrice, // backend converts rupees to paise
          category: formData.category,
          stock: numStock,
          description: formData.description.trim(),
          images: finalImages,
          image_url: finalImages[0] || "",
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to save product");
      }

      toast.success(mode === "new" ? "Product added" : "Product updated");
      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error saving product";
      setInlineError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Breadcrumb / Back */}
      <div className="mb-6">
        <Link
          href="/admin"
          className="text-[13px] text-[#8A8780] hover:text-[#1A1A1A] transition-colors"
        >
          ← Back to products
        </Link>
      </div>

      <div className="bg-white border border-[#E5E4E0] p-8 shadow-sm">
        <h1 className="font-serif text-[26px] text-[#1A1A1A] mb-1">
          {mode === "new" ? "Add New Product" : "Edit Product"}
        </h1>
        <p className="text-[13px] text-[#8A8780] mb-8">
          {mode === "new"
            ? "Enter the product details below to publish it to your store."
            : "Update pricing, inventory, or gallery images."}
        </p>

        {inlineError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium">
            {inlineError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] mb-1.5 font-medium">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. 750W Mixer Grinder"
              className="w-full h-11 px-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] placeholder:text-[#B0AEA8] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors"
            />
          </div>

          {/* Price & Category in 2 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Price */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] mb-1.5 font-medium">
                Price in ₹ *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] text-[#8A8780]">
                  ₹
                </span>
                <input
                  type="number"
                  required
                  min="1"
                  step="any"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="2400"
                  className="w-full h-11 pl-8 pr-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] placeholder:text-[#B0AEA8] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors"
                />
              </div>
              <p className="text-[11px] text-[#8A8780] mt-1">
                Enter rupees (e.g. 2400). Stored automatically as paise.
              </p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] mb-1.5 font-medium">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as ProductFormData["category"],
                  })
                }
                className="w-full h-11 px-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors cursor-pointer"
              >
                <option value="clothing">Clothing</option>
                <option value="accessories">Accessories</option>
                <option value="home">Home</option>
                <option value="care">Care</option>
              </select>
            </div>
          </div>

          {/* Stock Quantity */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] mb-1.5 font-medium">
              {mode === "edit"
                ? "Stock Available (set to 0 if out of stock) *"
                : "Stock Quantity *"}
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              placeholder="10"
              className="w-full h-11 px-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] placeholder:text-[#B0AEA8] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors sm:w-48"
            />
            <p className="text-[11px] text-[#8A8780] mt-1">
              If 0, card displays &quot;Out of stock&quot; and customers can request restock alerts.
            </p>
          </div>

          {/* ─── Product Images (Multi-image Upload + Reorder) ─── */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] font-medium">
                Product Images ({formData.images.length})
              </label>
              <span className="text-[11px] text-[#8A8780]">
                First image is used as the product cover
              </span>
            </div>

            {/* Multi-file Upload Drop Zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`relative border-2 border-dashed transition-colors p-6 text-center cursor-pointer ${
                dragOver
                  ? "border-[#1A1A1A] bg-[#F9F8F6]"
                  : "border-[#D5D4D0] bg-white hover:border-[#8A8780]"
              } ${uploading ? "pointer-events-none opacity-70" : ""}`}
              onClick={() => !uploading && fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                onChange={handleFileSelect}
                className="hidden"
              />

              {uploading ? (
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <svg className="w-8 h-8 text-[#8A8780] animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.4" strokeDashoffset="10" />
                    </svg>
                  </div>
                  <p className="text-[13px] text-[#8A8780]">
                    Uploading... {uploadProgress}%
                  </p>
                  <div className="w-48 mx-auto h-1.5 bg-[#E5E4E0] overflow-hidden">
                    <div
                      className="h-full bg-[#1A1A1A] transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8A8780" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <p className="text-[13px] text-[#1A1A1A] font-medium">
                    Click to select or drag &amp; drop one or more images
                  </p>
                  <p className="text-[11px] text-[#8A8780]">
                    JPEG, PNG, WebP, AVIF or GIF · Max 10 MB per image (up to 12 images)
                  </p>
                </div>
              )}
            </div>

            {/* OR divider */}
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-[1px] bg-[#E5E4E0]" />
              <span className="text-[11px] text-[#8A8780] uppercase tracking-wider font-medium">
                or add image URL
              </span>
              <div className="flex-1 h-[1px] bg-[#E5E4E0]" />
            </div>

            {/* Manual URL input + Add button */}
            <div className="flex gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddUrl();
                  }
                }}
                placeholder="https://res.cloudinary.com/... or any image URL"
                className="flex-1 h-11 px-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] placeholder:text-[#B0AEA8] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors font-mono"
              />
              <button
                type="button"
                onClick={handleAddUrl}
                disabled={!urlInput.trim()}
                className="h-11 px-4 border border-[#E5E4E0] bg-[#F9F8F6] text-[12px] uppercase tracking-wider font-medium text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
              >
                + Add URL
              </button>
            </div>

            {/* Ordered Gallery Previews */}
            {formData.images.length > 0 && (
              <div className="mt-4 space-y-2.5">
                {formData.images.map((imgUrl, index) => {
                  const hasFailed = Boolean(failedPreviews[imgUrl]);
                  return (
                    <div
                      key={imgUrl}
                      className="flex items-center gap-3 p-3 bg-[#F9F8F6] border border-[#E5E4E0]"
                    >
                      <div
                        className="w-12 h-14 relative bg-[#F2F1EF] overflow-hidden border border-[#E5E4E0] shrink-0"
                        style={{
                          position: "relative",
                          width: 48,
                          height: 56,
                          overflow: "hidden",
                        }}
                      >
                        {hasFailed ? (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-red-600">
                            Err
                          </div>
                        ) : (
                          <Image
                            src={imgUrl}
                            alt={`Product image ${index + 1}`}
                            width={48}
                            height={56}
                            className="w-full h-full object-cover"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            unoptimized
                            onError={() =>
                              setFailedPreviews((prev) => ({
                                ...prev,
                                [imgUrl]: true,
                              }))
                            }
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-[#1A1A1A]">
                            #{index + 1}
                          </span>
                          {index === 0 ? (
                            <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-medium bg-[#1A1A1A] text-white">
                              Cover
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setAsCover(index)}
                              className="text-[11px] text-[#8A8780] hover:text-[#1A1A1A] underline underline-offset-2 cursor-pointer"
                            >
                              Make cover
                            </button>
                          )}
                          {hasFailed && (
                            <span className="text-[11px] text-red-600">
                              Preview failed
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#8A8780] truncate mt-0.5 font-mono">
                          {imgUrl}
                        </p>
                      </div>

                      {/* Reorder & Remove buttons */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveImage(index, index - 1)}
                          disabled={index === 0}
                          title="Move up"
                          className="w-7 h-7 flex items-center justify-center border border-[#E5E4E0] bg-white text-[#1A1A1A] hover:border-[#1A1A1A] disabled:opacity-30 cursor-pointer"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(index, index + 1)}
                          disabled={index === formData.images.length - 1}
                          title="Move down"
                          className="w-7 h-7 flex items-center justify-center border border-[#E5E4E0] bg-white text-[#1A1A1A] hover:border-[#1A1A1A] disabled:opacity-30 cursor-pointer"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="w-7 h-7 flex items-center justify-center text-[#8A8780] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Remove image"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#8A8780] mb-1.5 font-medium">
              Description
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe wattage, capacity, warranty, jars/accessories included, wholesale options..."
              className="w-full p-3.5 bg-white border border-[#E5E4E0] text-[13px] text-[#1A1A1A] placeholder:text-[#B0AEA8] focus:outline-none focus:border-[#1A1A1A] rounded-none transition-colors resize-y"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#E5E4E0] flex items-center justify-between">
            <Link
              href="/admin"
              className="text-[13px] text-[#8A8780] hover:text-[#1A1A1A] transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving || uploading}
              className="h-11 px-6 bg-[#1A1A1A] text-white text-[13px] font-medium uppercase tracking-wider hover:bg-black active:scale-[0.98] transition-all rounded-none cursor-pointer disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : mode === "new"
                ? "Add Product"
                : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
