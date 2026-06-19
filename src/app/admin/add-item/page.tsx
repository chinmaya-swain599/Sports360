"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function AddItemPage() {
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setImageFile(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl("");
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl("");
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, imageFile, price, description };
    console.log("Add Item payload:", payload);
    alert("Item submitted (check console for payload)");
    // reset form
    setName("");
    setImageFile(null);
    setPreviewUrl("");
    setPrice("");
    setDescription("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-screen flex-col items-center justify-center bg-black p-4 text-gray-100"
    >
      <h1 className="mb-6 text-3xl font-bold text-[#d4af37]">
        Admin – Add New Item
      </h1>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-4 rounded-lg bg-gray-900 p-6 shadow-lg"
      >
        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-300" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded border border-gray-700 bg-gray-800 p-2 text-gray-100 focus:border-[#d4af37] focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-300" htmlFor="imageFile">
            Product Image
          </label>
          <input
            id="imageFile"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="rounded border border-gray-700 bg-gray-800 p-2 text-gray-100 focus:border-[#d4af37] focus:outline-none"
          />
          {previewUrl && (
            <div className="mt-2 flex items-center gap-2">
              <img src={previewUrl} alt="Preview" className="h-32 object-cover rounded" />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="text-sm text-[#d4af37] hover:underline"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-300" htmlFor="price">
            Price
          </label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded border border-gray-700 bg-gray-800 p-2 text-gray-100 focus:border-[#d4af37] focus:outline-none"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm text-gray-300" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded border border-gray-700 bg-gray-800 p-2 text-gray-100 focus:border-[#d4af37] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-[#d4af37] py-2 font-semibold text-black hover:bg-[#f5d76e]"
        >
          Add Item
        </button>
      </form>
    </motion.div>
  );
}
