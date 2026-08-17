"use client"

import React, { useEffect, useRef, useState } from "react"
import { Send, MessageSquare, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { users } from "@/lib/mock-data/users"
import type { ChatThread } from "@/lib/mock-data/messages"
import { MessageBubble } from "./MessageBubble"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ChatWindowProps {
  thread: ChatThread | null
  currentUserId: string
  onSendMessage: (text: string) => void
  onBack?: () => void
}

export function ChatWindow({ thread, currentUserId, onSendMessage, onBack }: ChatWindowProps) {
  const [inputText, setInputText] = useState("")
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom helper
  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight
    }
  }

  // Scroll to bottom on mount or when thread/messages change
  useEffect(() => {
    scrollToBottom()
  }, [thread, thread?.messages?.length])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return
    onSendMessage(inputText.trim())
    setInputText("")
  }

  // Resolve other participant
  const otherUserId = thread?.participants.find((id) => id !== currentUserId)
  const contact = users.find((u) => u.id === otherUserId)

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case "mentor":
        return "Mentor"
      case "student":
        return "Student"
      case "industry":
        return "Industry Partner"
      default:
        return role || ""
    }
  }

  const getRoleTagStyles = (role?: string) => {
    switch (role) {
      case "mentor":
        return "bg-primary/10 text-primary"
      case "student":
        return "bg-accent/10 text-accent"
      case "industry":
        return "bg-sky-500/10 text-sky-700"
      default:
        return "bg-surface-3 text-ink-muted"
    }
  }

  if (!thread || !contact) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-canvas p-8 text-center">
        <div className="rounded-full bg-surface-1 p-4 border border-border">
          <MessageSquare className="size-8 text-ink-subtle" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-ink">No conversation selected</h3>
        <p className="mt-1 max-w-sm text-sm text-ink-muted">
          Choose a contact from the list to view your message history and start chatting.
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-surface-1">
      {/* Active contact header */}
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-border px-6">
        <div className="flex min-w-0 items-center gap-3">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="md:hidden text-ink-muted -ml-2"
              onClick={onBack}
              aria-label="Back to conversations list"
            >
              <ArrowLeft className="size-5" />
            </Button>
          )}
          <Avatar className="size-10 rounded-md shrink-0">
            <AvatarFallback className="rounded-md bg-primary/10 text-xs font-semibold text-primary">
              {contact.avatarInitials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-sm font-semibold text-ink">{contact.name}</h2>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                  getRoleTagStyles(contact.role)
                )}
              >
                {getRoleLabel(contact.role)}
              </span>
            </div>
            <p className="truncate text-[12px] text-ink-muted">
              {contact.internshipTitle || contact.organization}
            </p>
          </div>
        </div>
      </div>

      {/* Message stream */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto bg-canvas p-6 space-y-4"
      >
        {thread.messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-sm text-ink-subtle">
            No messages yet. Send a message to start the conversation.
          </div>
        ) : (
          thread.messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={msg.senderId === currentUserId}
            />
          ))
        )}
      </div>

      {/* Input panel */}
      <form
        onSubmit={handleSend}
        className="flex shrink-0 items-center gap-3 border-t border-border bg-surface-1 p-4"
      >
        <Input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Message ${contact.name}...`}
          className="flex-1 h-10 border-border bg-canvas focus-visible:bg-surface-1"
          maxLength={1000}
        />
        <Button
          type="submit"
          size="default"
          className="h-10 px-4 bg-primary text-white hover:bg-primary/95 shrink-0"
          disabled={!inputText.trim()}
        >
          <span className="hidden sm:inline">Send</span>
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  )
}
