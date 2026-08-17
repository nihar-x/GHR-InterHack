"use client"

import { cn } from "@/lib/utils"
import type { Message } from "@/lib/mock-data/messages"

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(message.timestamp))

  return (
    <div className={cn("flex w-full flex-col", isOwn ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[70%] rounded-lg px-4 py-2.5 text-sm leading-relaxed",
          isOwn
            ? "bg-primary text-white rounded-br-none"
            : "bg-surface-2 text-ink rounded-bl-none border border-border"
        )}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
        <p
          className={cn(
            "mt-1 text-[10px] select-none text-right font-medium tracking-wide",
            isOwn ? "text-white/70" : "text-ink-subtle"
          )}
        >
          {formattedTime}
        </p>
      </div>
    </div>
  )
}
