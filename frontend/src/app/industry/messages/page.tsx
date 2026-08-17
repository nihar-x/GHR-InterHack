"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "@/components/shared/Sidebar"
import { Topbar } from "@/components/shared/Topbar"
import { ChatThreadList } from "@/components/shared/ChatThreadList"
import { ChatWindow } from "@/components/shared/ChatWindow"
import { mockThreads as initialThreads, users } from "@/lib/mock-data"

const currentUserId = "industry-001"
const currentUser = users.find((user) => user.id === currentUserId)!

export default function IndustryMessagesPage() {
  const [threads, setThreads] = useState(() =>
    initialThreads.filter((thread) => thread.participants.includes(currentUserId))
  )
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    threads.length > 0 ? threads[0].id : null
  )

  const activeThread = threads.find((t) => t.id === activeThreadId) || null

  const handleSendMessage = (text: string) => {
    if (!activeThreadId) return

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUserId,
      text,
      timestamp: new Date().toISOString(),
    }

    setThreads((prevThreads) =>
      prevThreads.map((t) => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            messages: [...t.messages, newMessage],
          }
        }
        return t
      })
    )
  }

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar role="industry" />
      <div className="flex flex-1 flex-col md:pl-[240px]">
        <Topbar user={currentUser} />
        <main className="flex-1 overflow-hidden">
          <div className="flex h-[calc(100vh-80px)] overflow-hidden">
            {/* Conversation sidebar list */}
            <div
              className={cn(
                "w-full md:w-[320px] shrink-0 border-r border-border h-full bg-surface-1",
                activeThreadId !== null && "hidden md:block"
              )}
            >
              <ChatThreadList
                threads={threads}
                activeThreadId={activeThreadId}
                currentUserId={currentUserId}
                onSelectThread={setActiveThreadId}
              />
            </div>

            {/* Conversation window chat stream */}
            <div
              className={cn(
                "flex-1 h-full",
                activeThreadId === null && "hidden md:block"
              )}
            >
              <ChatWindow
                thread={activeThread}
                currentUserId={currentUserId}
                onSendMessage={handleSendMessage}
                onBack={() => setActiveThreadId(null)}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
