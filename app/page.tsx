"use client"

import { useState } from "react"
import { ImageUploadZone } from "@/components/image-upload-zone"
import { DesignGenerator } from "@/components/design-generator"
import { DesignGallery } from "@/components/design-gallery"

export default function Page() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [generatedDesigns, setGeneratedDesigns] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleImagesUpload = (images: string[]) => {
    setUploadedImages(images)
  }

  const handleGenerateDesigns = async () => {
    if (uploadedImages.length === 0) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/generate-designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ images: uploadedImages }),
      })

      if (response.ok) {
        const data = await response.json()
        setGeneratedDesigns(data.designs)
      }
    } catch (error) {
      console.error("Error generating designs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">Moodboard AI</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Transform your visual inspiration into stunning designs
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Upload Section */}
          <div className="space-y-6">
            <ImageUploadZone onImagesUpload={handleImagesUpload} uploadedImages={uploadedImages} />

            <DesignGenerator
              uploadedImagesCount={uploadedImages.length}
              isLoading={isLoading}
              onGenerate={handleGenerateDesigns}
            />
          </div>

          {/* Right: Results Section */}
          <div>
            {generatedDesigns.length > 0 ? (
              <DesignGallery designs={generatedDesigns} />
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 dark:border-slate-700 dark:bg-slate-900">
                <div className="text-center">
                  <p className="text-slate-500 dark:text-slate-400">
                    Upload images and generate designs to see results here
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
