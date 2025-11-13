"use client"

import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

interface DesignGeneratorProps {
  uploadedImagesCount: number
  isLoading: boolean
  onGenerate: () => void
}

export function DesignGenerator({ uploadedImagesCount, isLoading, onGenerate }: DesignGeneratorProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Generate Designs</h2>

      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Upload at least 1 image to generate AI-powered design variations based on your moodboard.
      </p>

      <Button
        onClick={onGenerate}
        disabled={uploadedImagesCount === 0 || isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        size="lg"
      >
        <Sparkles className="mr-2 h-5 w-5" />
        {isLoading ? "Generating..." : "Generate 3 Designs"}
      </Button>

      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Each design is uniquely generated based on the colors, styles, and composition of your uploaded images.
      </p>
    </div>
  )
}
