"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import Image from "next/image"

interface DesignGalleryProps {
  designs: string[]
}

export function DesignGallery({ designs }: DesignGalleryProps) {
  const downloadDesign = async (design: string, index: number) => {
    try {
      const link = document.createElement("a")
      link.href = design
      link.download = `design-${index + 1}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Error downloading design:", error)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Generated Designs</h2>

      <div className="space-y-4">
        {designs.map((design, index) => (
          <div key={index} className="group overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
            <div className="relative aspect-square bg-slate-100 dark:bg-slate-800">
              <Image
                src={design || "/placeholder.svg"}
                alt={`Design ${index + 1}`}
                fill
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Design {index + 1}</span>
              <Button
                onClick={() => downloadDesign(design, index)}
                size="sm"
                variant="outline"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Download className="mr-2 h-4 w-4" />
                Download PNG
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
