"use client"

import type React from "react"

import { useState } from "react"
import { Upload, X } from "lucide-react"
import Image from "next/image"

interface ImageUploadZoneProps {
  onImagesUpload: (images: string[]) => void
  uploadedImages: string[]
}

export function ImageUploadZone({ onImagesUpload, uploadedImages }: ImageUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    processFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    processFiles(files)
  }

  const processFiles = (files: File[]) => {
    const imageFiles = files.filter((file) => file.type.startsWith("image/"))

    // Limit to 5 images total
    const remainingSlots = 5 - uploadedImages.length
    const filesToProcess = imageFiles.slice(0, remainingSlots)

    filesToProcess.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        onImagesUpload([...uploadedImages, result])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index)
    onImagesUpload(newImages)
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Upload Images (Max 5)</label>

      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-lg border-2 border-dashed transition-colors ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/30"
            : "border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/50"
        } p-8`}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 cursor-pointer opacity-0"
          disabled={uploadedImages.length >= 5}
        />

        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="h-10 w-10 text-slate-400" />
          <div className="text-center">
            <p className="font-medium text-slate-700 dark:text-slate-300">Drag and drop your images here</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">or click to select files</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{uploadedImages.length} / 5 images uploaded</p>
          </div>
        </div>
      </div>

      {/* Image Preview Grid */}
      {uploadedImages.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {uploadedImages.map((image, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={image || "/placeholder.svg"}
                alt={`Uploaded ${index + 1}`}
                fill
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/50"
              >
                <X className="h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
