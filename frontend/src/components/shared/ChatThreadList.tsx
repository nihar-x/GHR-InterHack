"use client"

import { cn } from "@/lib/utils"
import { users } from "@/lib/mock-data/users"
import type { ChatThread } from "@/lib/mock-data/messages"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ChatThreadListProps {
  threads: ChatThread[]
  activeThreadId: string | null
  currentUserId: string
  onSelectThread: (threadId: string) => void
}

export function ChatThreadList({
  threads,
  activeThreadId,
  currentUserId,
  onSelectThread,
}: ChatThreadListProps) {
  // Map role to tailwind styling
  const getRoleTagStyles = (role: string) => {
    switch (role) {
      case "mentor":
        return "bg-primary/10 text-primary" // Purple
      case "student":
        return "bg-accent/10 text-accent" // Orange
      case "industry":
        return "bg-sky-500/10 text-sky-700" // Sky Blue
      default:
        return "bg-surface-3 text-ink-muted"
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "mentor":
        return "Mentor"
      case "student":
        return "Student"
      case "industry":
        return "Industry"
      default:
        return role
    }
  };

  const formatThreadTime = (isoString?: string) => {
    if (!isoString) return ""
    const date = new Date(isoString)
    const now = new Date()
    
    // If today, show time. If not today, show short date.
    if (date.toDateString() === now.toDateString()) {
      return new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(date)
    }
    
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(date)
  };

  return (
    <div className="flex h-full flex-col bg-surface-1">
      <div className="border-b border-border p-4">
        <h2 className="text-base font-semibold text-ink">Conversations</h2>
        <p className="text-[12px] text-ink-muted">Select a contact to view messages</p>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-border/60">
        {threads.length === 0 ? (
          <div className="flex h-32 items-center justify-center p-4 text-center text-sm text-ink-subtle">
            No active conversations
          </div>
        ) : (
          threads.map((thread) => {
            const otherUserId = thread.participants.find((id) => id !== currentUserId)
            const contact = users.find((u) => u.id === otherUserId)

            if (!contact) return null

            const lastMessage = thread.messages[thread.messages.length - 1]
            const isActive = thread.id === activeThreadId

            return (
              <button
                key={thread.id}
                onClick={() => onSelectThread(thread.id)}
                className={cn(
                  "flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-2",
                  isActive && "bg-surface-2 border-l-2 border-primary pl-3.5"
                )}
              >
                <Avatar className="size-10 rounded-md shrink-0">
                  <AvatarFallback className="rounded-md bg-primary/10 text-xs font-semibold text-primary">
                    {contact.avatarInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-sm font-semibold text-ink">
                      {contact.name}
                    </span>
                    <span className="shrink-0 text-[11px] text-ink-subtle">
                      {formatThreadTime(lastMessage?.timestamp)}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="truncate text-[13px] text-ink-muted">
                      {lastMessage ? lastMessage.text : "No messages yet"}
                    </p>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                        getRoleTagStyles(contact.role)
                      )}
                    >
                      {getRoleLabel(contact.role)}
                    </span>
                  </div>
                </div>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
