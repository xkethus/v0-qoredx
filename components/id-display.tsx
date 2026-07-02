"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface IdDisplayProps {
  id: string
  showLabel?: boolean
  className?: string
}

export function IdDisplay({ id, showLabel = true, className = "" }: IdDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(id)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showLabel && <span className="text-sm text-muted-foreground">ID:</span>}
      <code className="bg-black/30 px-2 py-1 rounded font-mono text-xs sm:text-sm">{id}</code>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={copyToClipboard}>
              {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
              <span className="sr-only">Copiar ID</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{copied ? "¡Copiado!" : "Copiar ID"}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
