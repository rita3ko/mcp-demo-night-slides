import { SlideContainer } from "@/components"
import { Highlight, themes } from "prism-react-renderer"

const workerLoaderCode = `// Generate a unique ID for this execution
const executionId = \`code-\${Date.now()}-\${Math.random().toString(36).slice(2, 9)}\`;

// Get the dynamic worker using Worker Loader
const worker = this.env.CODE_EXECUTOR.get(executionId, async () => {
  return {
    compatibilityDate: '2025-06-01',
    compatibilityFlags: ['nodejs_compat'],
    mainModule: 'executor.js',
    modules: {
      'executor.js': workerCode,
    },
    globalOutbound: undefined,
    env: {},
  };
});`

const llmGeneratedCode = `async () => {
  const today = new Date();
  today.setHours(17, 0, 0, 0); // Set to 5pm today
  const dateStr = today.toISOString();
  
  return await codemode.create_event({
    title: "mcp night",
    location: "regency hall",
    date: dateStr
  });
}`

interface CodeBlockProps {
  code: string
  borderColor: string
  bgColor: string
}

function CodeBlock({ code, borderColor, bgColor }: CodeBlockProps) {
  return (
    <Highlight theme={themes.github} code={code} language="javascript">
      {({ tokens, getLineProps, getTokenProps }) => (
        <div
          className={`rounded-lg border ${borderColor} ${bgColor} p-3 overflow-auto`}
        >
          <pre className="text-[9px] md:text-[10px] font-mono whitespace-pre leading-relaxed">
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        </div>
      )}
    </Highlight>
  )
}

export function CodeSlide() {
  return (
    <SlideContainer showDots={false}>
      <div className="flex flex-col items-center gap-4 w-full max-w-6xl scale-[0.9] md:scale-100 origin-top">
        <h2 className="text-center text-foreground-100 text-xl md:text-2xl">
          The Code
        </h2>

        <div className="flex flex-col md:flex-row gap-4 w-full">
          {/* Left: How we call that code */}
          <div className="flex-1 flex flex-col gap-1">
            <h3 className="text-xs font-medium text-compute-100">
              How we call that code:
            </h3>
            <CodeBlock
              code={workerLoaderCode}
              borderColor="border-compute-100"
              bgColor="bg-background-200"
            />
          </div>

          {/* Right: LLM Generated Code */}
          <div className="flex-1 flex flex-col gap-1">
            <h3 className="text-xs font-medium text-ai-100">
              LLM Generated Code:
            </h3>
            <CodeBlock
              code={llmGeneratedCode}
              borderColor="border-ai-100"
              bgColor="bg-background-200"
            />
          </div>
        </div>

        {/* Isolates section */}
        <div className="flex flex-col items-center gap-2 mt-2 w-full">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-medium text-foreground-100">
              Isolates vs. Containers
            </h3>
            <div className="rounded border border-accent-100/30 bg-accent-100/5 px-3 py-1">
              <p className="text-xs font-medium text-accent-100">
                No containers = instant spin-up
              </p>
            </div>
          </div>

          {/* Diagram image */}
          <div className="relative flex items-center justify-center">
            <img
              src="/workers-diagram.png"
              alt="Isolates vs Containers comparison diagram"
              className="pointer-events-none relative h-auto w-full max-w-[500px] select-none"
            />
          </div>
        </div>
      </div>
    </SlideContainer>
  )
}
