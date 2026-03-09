import { SlideContainer } from "@/components"

export function ComparisonSlide() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-center text-foreground-100">
          Traditional MCP vs. Code Mode
        </h2>

        <div className="relative max-h-[60vh] max-w-5xl overflow-hidden rounded-lg border-2 border-border-100 bg-background-200">
          {/* Replace src with your comparison image */}
          <img
            src="/comparison.png"
            alt="Traditional MCP vs Code Mode comparison"
            className="h-full w-full object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <div className="hidden flex h-80 w-[700px] items-center justify-center p-8 text-center">
            <div className="flex flex-col gap-2">
              <p className="text-foreground-200">
                Insert comparison diagram here
              </p>
              <p className="font-mono text-sm text-foreground-200/60">
                /public/comparison.png
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  )
}
