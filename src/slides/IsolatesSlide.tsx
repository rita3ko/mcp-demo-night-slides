import { SlideContainer } from "@/components"
import { Dots } from "@/components"

export function IsolatesSlide() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-balance text-center text-foreground-100">
          Serverless architecture, from the ground up
        </h2>
        <h3 className="text-center text-foreground-200">
          Isolates vs. Containers
        </h3>

        {/* Diagram image from Workers page */}
        <div className="relative mt-4 flex max-w-3xl items-center justify-center p-6">
          <Dots className="opacity-30" />
          <img
            src="/workers-diagram.png"
            alt="Isolates vs Containers comparison diagram"
            className="pointer-events-none relative h-auto w-full max-w-[720px] select-none"
          />
        </div>

        {/* Key message */}
        <div className="mt-4 rounded-lg border border-accent-100/30 bg-accent-100/5 px-6 py-3">
          <p className="text-center font-medium text-accent-100">
            No containers = instant spin-up
          </p>
        </div>
      </div>
    </SlideContainer>
  )
}
