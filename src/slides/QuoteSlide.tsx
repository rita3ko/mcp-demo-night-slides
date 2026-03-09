import { SlideContainer } from "@/components"

export function QuoteSlide() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center max-w-4xl px-8">
        <blockquote className="text-center">
          <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground-100 italic">
            "Making an LLM perform tasks with tool calling is like putting
            Shakespeare through a month-long class in Mandarin and then asking
            him to write a play in it. It's just not going to be his best work."
          </p>
          <footer className="mt-8 text-lg md:text-xl text-accent-100 font-medium">
            — Kenton Varda
          </footer>
        </blockquote>
      </div>
    </SlideContainer>
  )
}
