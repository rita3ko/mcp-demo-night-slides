import { SlideContainer } from "@/components"

// Reusable box component with different styles
interface BoxProps {
  children: React.ReactNode
  variant?:
    | "default"
    | "ai"
    | "compute"
    | "code"
    | "muted"
    | "header"
    | "response"
  className?: string
  small?: boolean
}

function Box({
  children,
  variant = "default",
  className = "",
  small = false,
}: BoxProps) {
  const variants = {
    default: "border-border-100 bg-background-200",
    ai: "border-ai-100 bg-ai-100/10",
    compute: "border-compute-100 bg-compute-100/10",
    code: "border-media-100 bg-media-100/10 font-mono text-[10px]",
    muted: "border-border-100/50 bg-background-100/50 text-foreground-200",
    header: "border-accent-100 bg-accent-100/10",
    response: "border-ai-100/50 bg-ai-100/5",
  }

  return (
    <div
      className={`rounded border ${variants[variant]} ${
        small ? "px-2 py-1" : "px-3 py-2"
      } ${className}`}
    >
      {children}
    </div>
  )
}

// Arrow components
function DownArrow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="flex flex-col items-center">
        <div className="w-px h-3 bg-border-100" />
        <div className="border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border-100" />
      </div>
    </div>
  )
}

function DownArrowLong({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="flex flex-col items-center">
        <div className="w-px h-6 bg-border-100" />
        <div className="border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border-100" />
      </div>
    </div>
  )
}

function MergeArrows() {
  return (
    <div className="flex justify-center items-end gap-[140px] h-6">
      <div className="flex flex-col items-center">
        <div className="w-px h-3 bg-border-100" />
        <div className="w-[70px] h-px bg-border-100 translate-x-[35px]" />
      </div>
      <div className="flex flex-col items-center">
        <div className="w-px h-3 bg-border-100" />
        <div className="w-[70px] h-px bg-border-100 -translate-x-[35px]" />
      </div>
    </div>
  )
}

// Column component for each approach
function AgentColumn({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center w-[260px]">
      <Box variant="header" className="w-full text-center mb-2">
        <div className="text-xs font-medium text-accent-100">{title}</div>
        <div className="text-[10px] text-foreground-200">{subtitle}</div>
      </Box>
      {children}
    </div>
  )
}

export function ArchitectureSlide() {
  return (
    <SlideContainer showDots={false}>
      <div className="flex flex-col items-center scale-[0.85] md:scale-100 origin-top">
        {/* Title */}
        <h2 className="text-center text-foreground-100 text-2xl md:text-3xl mb-1">
          Behind the Scenes
        </h2>
        <p className="text-center text-foreground-200 text-sm mb-4">
          MCP Agent vs CodeMode Agent
        </p>

        {/* User Request */}
        <Box variant="header" className="w-[560px] text-center mb-2">
          <div className="text-xs font-medium text-accent-100">
            USER REQUEST
          </div>
          <div className="text-[10px] text-foreground-200 italic">
            "Create an event for tomorrow at 5pm"
          </div>
        </Box>

        {/* Split arrows */}
        <div className="flex justify-center items-end w-[560px] h-4 mb-2">
          <div className="flex-1 flex justify-end pr-[130px]">
            <div className="w-px h-4 bg-border-100" />
          </div>
          <div className="flex-1 flex justify-start pl-[130px]">
            <div className="w-px h-4 bg-border-100" />
          </div>
        </div>

        {/* Two columns */}
        <div className="flex gap-8">
          {/* LEFT: MCP Agent (Tool-Calling) */}
          <AgentColumn title="MCP AGENT" subtitle="(Tool-Calling)">
            <DownArrow />

            {/* AI Gateway */}
            <Box variant="ai" className="w-full text-center" small>
              <div className="text-[10px] font-medium text-ai-100">
                AI GATEWAY
              </div>
              <div className="text-[9px] text-foreground-200">
                Claude Sonnet 4
              </div>
            </Box>

            <DownArrow />

            {/* Tool call decision */}
            <Box variant="muted" className="w-full" small>
              <div className="text-[9px] text-foreground-200 italic">
                "I'll call create_event"
              </div>
              <div className="text-[9px] mt-1">
                <span className="text-compute-100 font-mono">Tool:</span>{" "}
                <span className="font-mono">create_event</span>
              </div>
              <div className="text-[9px]">
                <span className="text-compute-100 font-mono">Args:</span>{" "}
                <span className="font-mono">{`{title, date, ...}`}</span>
              </div>
            </Box>

            <DownArrowLong />

            {/* HTTP POST */}
            <Box variant="compute" className="w-full text-center" small>
              <div className="text-[9px] font-mono text-compute-100">
                HTTP POST /mcp
              </div>
              <div className="text-[8px] text-foreground-200 font-mono">
                JSON-RPC: tools/call
              </div>
            </Box>

            <DownArrow />
          </AgentColumn>

          {/* RIGHT: CodeMode Agent */}
          <AgentColumn title="CODEMODE AGENT" subtitle="(Code Generation)">
            <DownArrow />

            {/* AI Gateway - first call */}
            <Box variant="ai" className="w-full text-center" small>
              <div className="text-[10px] font-medium text-ai-100">
                AI GATEWAY
              </div>
              <div className="text-[9px] text-foreground-200">
                Claude Sonnet 4
              </div>
            </Box>

            <DownArrow />

            {/* Codemode tool decision */}
            <Box variant="muted" className="w-full" small>
              <div className="text-[9px] text-foreground-200 italic">
                "I'll use codemode tool"
              </div>
              <div className="text-[9px] mt-1">
                <span className="text-media-100 font-mono">Tool:</span>{" "}
                <span className="font-mono">codemode</span>
              </div>
            </Box>

            <DownArrow />

            {/* Generated code */}
            <Box variant="code" className="w-full" small>
              <div className="text-media-100 text-[8px]">Generated JS:</div>
              <pre className="text-[8px] text-foreground-100 whitespace-pre mt-0.5">{`async () => {
  return codemode
    .create_event({...})
}`}</pre>
            </Box>

            <DownArrow />

            {/* Worker Loader */}
            <Box variant="compute" className="w-full text-center" small>
              <div className="text-[9px] font-medium text-compute-100">
                WORKER LOADER
              </div>
              <div className="text-[8px] text-foreground-200">
                Sandboxed Execution
              </div>
            </Box>

            <DownArrow />

            {/* HTTP POST */}
            <Box variant="compute" className="w-full text-center" small>
              <div className="text-[9px] font-mono text-compute-100">
                HTTP POST /mcp
              </div>
              <div className="text-[8px] text-foreground-200 font-mono">
                JSON-RPC: tools/call
              </div>
            </Box>

            <DownArrow />
          </AgentColumn>
        </div>

        {/* Merge arrows */}
        <MergeArrows />

        {/* Shared MCP Server */}
        <Box variant="compute" className="w-[560px] mt-1">
          <div className="text-center">
            <div className="text-xs font-medium text-compute-100">
              MCP SERVER
            </div>
            <div className="text-[9px] text-foreground-200">
              Durable Object (shared session via RPC)
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-2">
            <div className="text-[8px] font-mono px-2 py-0.5 rounded bg-compute-100/20 text-compute-100">
              Protocol Handler
            </div>
            <span className="text-foreground-200">→</span>
            <div className="text-[8px] font-mono px-2 py-0.5 rounded bg-compute-100/20 text-compute-100">
              Tool Execution
            </div>
            <span className="text-foreground-200">→</span>
            <div className="text-[8px] font-mono px-2 py-0.5 rounded bg-storage-100/20 text-storage-100">
              D1 (SQLite)
            </div>
          </div>
        </Box>

        <DownArrow className="mt-1" />

        {/* Response */}
        <Box variant="response" className="w-[560px] text-center">
          <div className="text-xs font-medium text-ai-100">
            RESPONSE TO USER
          </div>
          <div className="text-[10px] text-foreground-200 italic">
            "I've created your event for tomorrow!"
          </div>
        </Box>
      </div>
    </SlideContainer>
  )
}
