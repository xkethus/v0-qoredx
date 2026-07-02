import { IdDisplay } from "./id-display"

interface QerniumIdBadgeProps {
  id: string
  showCopyButton?: boolean
  className?: string
}

export function QerniumIdBadge({ id, showCopyButton = false, className = "" }: QerniumIdBadgeProps) {
  return (
    <div className={`inline-flex items-center text-xs bg-black/30 rounded px-2 py-1 ${className}`}>
      <span className="text-muted-foreground mr-1">ID:</span>
      {showCopyButton ? <IdDisplay id={id} showLabel={false} /> : <code className="font-mono">{id}</code>}
    </div>
  )
}
