import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { images } = await request.json()

    if (!images || images.length === 0) {
      return Response.json({ error: "No images provided" }, { status: 400 })
    }

    // Generate 3 unique design prompts based on the moodboard images
    const prompt = `You are a creative design assistant. Based on these ${images.length} reference images in a moodboard, generate 3 distinct, professional design concepts. 
    
For each design, provide:
1. A detailed visual description (2-3 sentences)
2. Color palette (3-5 colors)
3. Design style/mood
4. Key elements to include

Keep each design unique and creative. Output as JSON array with objects containing: description, colors (array), style, and elements.`

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: prompt,
      temperature: 0.8,
    })

    // Parse the response and create design objects
    const designConcepts = JSON.parse(text)

    // Generate placeholder design images (in production, use DALL-E or similar)
    const designs = designConcepts.slice(0, 3).map((concept: any, index: number) => {
      // Create a simple SVG representation based on concept
      const svg = createDesignSVG(concept, index)
      return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`
    })

    return Response.json({ designs })
  } catch (error) {
    console.error("Error generating designs:", error)
    return Response.json({ error: "Failed to generate designs" }, { status: 500 })
  }
}

function createDesignSVG(concept: any, index: number): string {
  const colors = concept.colors || ["#3b82f6", "#ec4899", "#8b5cf6"]
  const bgColor = colors[0]
  const accentColor = colors[1]
  const textColor = colors[2]

  return `
    <svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad${index}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${accentColor};stop-opacity:0.8" />
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" fill="url(#grad${index})"/>
      
      <!-- Geometric shapes -->
      <circle cx="200" cy="200" r="150" fill="${accentColor}" opacity="0.6"/>
      <rect x="600" y="100" width="250" height="250" fill="${textColor}" opacity="0.5" rx="20"/>
      <polygon points="512,100 900,400 700,900 124,900" fill="${bgColor}" opacity="0.3"/>
      
      <!-- Text -->
      <text x="512" y="512" font-size="48" font-weight="bold" text-anchor="middle" fill="white" opacity="0.9">
        ${concept.style || "Design " + (index + 1)}
      </text>
      <text x="512" y="600" font-size="24" text-anchor="middle" fill="white" opacity="0.7">
        ${concept.description?.substring(0, 40) || "Creative Concept"}...
      </text>
    </svg>
  `
}
