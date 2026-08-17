"use client"

import React, { useState, use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpenCheck, ChevronLeft, ClipboardCheck, Mail, Target, CalendarCheck2 } from "lucide-react"
import { MilestoneCard } from "@/components/shared/MilestoneCard"
import { Sidebar } from "@/components/shared/Sidebar"
import { StatCard } from "@/components/shared/StatCard"
import { Topbar } from "@/components/shared/Topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  milestones,
  skillGap,
  users,
  attendance as initialAttendance,
  type AttendanceRecord,
  type AttendanceStatus,
} from "@/lib/mock-data"

const getTodayString = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export default function IndustryStudentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const student = users.find((user) => user.id === id && user.role === "student")

  if (!student) {
    notFound()
  }

  const industryUser = users.find((user) => user.role === "industry")!
  const approvedMilestones = milestones.filter(
    (milestone) => milestone.studentId === student.id && milestone.status === "approved"
  )
  const studentSkillGap = skillGap.studentId === student.id ? skillGap : undefined

  // Attendance local state
  const [studentAttendance, setStudentAttendance] = useState<AttendanceRecord[]>(() => {
    const records = initialAttendance.filter((record) => record.studentId === student.id)
    return [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  })
  const [attendanceDate, setAttendanceDate] = useState(getTodayString())
  const [selectedStatus, setSelectedStatus] = useState<AttendanceStatus>("present")

  const handleMarkAttendance = (e: React.FormEvent) => {
    e.preventDefault()
    if (!attendanceDate) return

    const newRecord: AttendanceRecord = {
      id: `attendance-marked-${Date.now()}`,
      date: attendanceDate,
      status: selectedStatus,
      studentId: student.id,
    }

    setStudentAttendance((prev) => {
      const updated = [newRecord, ...prev]
      return updated.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    })
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar role="industry" />
      <div className="md:pl-[240px]">
        <Topbar user={industryUser} />
        <main className="mx-auto max-w-[1100px] space-y-8 px-5 py-8 md:px-8">
          <Link
            href="/industry/dashboard"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-primary"
          >
            <ChevronLeft className="size-4" />
            Back to industry dashboard
          </Link>

          <section className="flex flex-col justify-between gap-5 rounded-lg border border-border bg-surface-1 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
                {student.avatarInitials}
              </div>
              <div>
                <h1 className="text-[22px] font-semibold tracking-[-0.2px] text-ink">
                  {student.name}
                </h1>
                <p className="mt-1 text-sm text-ink-muted">
                  {student.internshipTitle ?? "Internship student"}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-subtle">
                  <Mail className="size-3.5" />
                  {student.email}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5 border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <div>
                <p className="text-[12px] uppercase tracking-[0.2px] text-ink-subtle">
                  Verified
                </p>
                <p className="mt-1 text-xl font-bold text-ink">{approvedMilestones.length}</p>
              </div>
              <div>
                <p className="text-[12px] uppercase tracking-[0.2px] text-ink-subtle">
                  Readiness
                </p>
                <p className="mt-1 text-xl font-bold text-ink">
                  {studentSkillGap ? `${studentSkillGap.score}%` : "N/A"}
                </p>
              </div>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <StatCard
              label="Approved milestones"
              value={approvedMilestones.length}
              detail="Verified records shared"
              icon={ClipboardCheck}
            />
            <StatCard
              label="Readiness score"
              value={studentSkillGap ? `${studentSkillGap.score}%` : "N/A"}
              detail={studentSkillGap ? "Current student report" : "No shared report yet"}
              icon={BookOpenCheck}
            />
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="rounded-lg border border-border bg-surface-1 shadow-none">
              <CardHeader className="p-6 pb-3">
                <div className="flex items-center gap-2 text-primary">
                  <Target className="size-5" />
                  <CardTitle className="text-base font-semibold text-ink">
                    Readiness summary
                  </CardTitle>
                </div>
                <p className="mt-1 text-[13px] text-ink-muted">
                  A read-only view of the student&apos;s shared skill profile.
                </p>
              </CardHeader>
              <CardContent className="p-6 pt-3">
                {studentSkillGap ? (
                  <>
                    <div className="flex items-end gap-3">
                      <span className="text-[56px] font-bold leading-none tracking-[-1px] text-primary">
                        {studentSkillGap.score}
                      </span>
                      <span className="pb-1.5 text-sm text-ink-muted">/ 100</span>
                    </div>
                    <div className="mt-5 h-3 rounded-pill bg-surface-2">
                      <div
                        className="h-3 rounded-pill bg-primary"
                        style={{ width: `${studentSkillGap.score}%` }}
                      />
                    </div>
                    <p className="mt-5 text-sm leading-6 text-ink-muted">
                      {studentSkillGap.summary}
                    </p>
                  </>
                ) : (
                  <p className="text-sm leading-6 text-ink-muted">
                    No readiness report is currently shared for this student.
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              {/* Verified milestones only */}
              <Card className="rounded-lg border border-border bg-surface-1 shadow-none">
                <CardHeader className="p-6 pb-3">
                  <CardTitle className="text-base font-semibold text-ink">
                    Verified milestones only
                  </CardTitle>
                  <p className="mt-1 text-[13px] text-ink-muted">
                    Pending and rejected submissions are hidden from industry view.
                  </p>
                </CardHeader>
                <CardContent className="grid gap-4 p-6 pt-2">
                  {approvedMilestones.length ? (
                    approvedMilestones.map((milestone) => (
                      <MilestoneCard key={milestone.id} milestone={milestone} />
                    ))
                  ) : (
                    <p className="rounded-md border border-border bg-surface-2 p-4 text-sm text-ink-muted">
                      No approved milestones are available yet.
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Attendance marking & log */}
              <Card className="rounded-lg border border-border bg-surface-1 shadow-none">
                <CardHeader className="p-6 pb-3">
                  <CardTitle className="text-base font-semibold text-ink">
                    Mark Attendance
                  </CardTitle>
                  <p className="mt-1 text-[13px] text-ink-muted">
                    Confirm this student&apos;s presence at your hosted internship.
                  </p>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-5">
                  <form onSubmit={handleMarkAttendance} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="attendance-date" className="text-xs font-semibold text-ink-muted uppercase tracking-[0.2px]">
                        Date
                      </Label>
                      <Input
                        id="attendance-date"
                        type="date"
                        value={attendanceDate}
                        onChange={(e) => setAttendanceDate(e.target.value)}
                        required
                        className="w-full text-ink border-border bg-canvas"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-ink-muted uppercase tracking-[0.2px]">
                        Status
                      </Label>
                      <div className="flex gap-2">
                        {(["present", "late", "absent"] as AttendanceStatus[]).map(
                          (statusOption) => (
                            <label
                              key={statusOption}
                              className={cn(
                                "flex-1 flex items-center justify-center cursor-pointer rounded-md border border-border px-3 py-2 text-sm font-semibold select-none transition-colors",
                                selectedStatus === statusOption
                                  ? "border-primary bg-primary/5 text-primary"
                                  : "hover:bg-surface-2 text-ink-muted"
                              )}
                            >
                              <input
                                className="sr-only"
                                type="radio"
                                name="status"
                                value={statusOption}
                                checked={selectedStatus === statusOption}
                                onChange={() => setSelectedStatus(statusOption)}
                              />
                              <span className="capitalize">{statusOption}</span>
                            </label>
                          )
                        )}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-accent text-white hover:bg-[var(--accent-hover)] font-semibold"
                    >
                      Mark Attendance
                    </Button>
                  </form>

                  <div className="border-t border-border pt-4">
                    <h3 className="text-sm font-semibold text-ink">Attendance Log</h3>
                    <p className="text-[12px] text-ink-muted mt-0.5 mb-3">
                      All attendance records logged for this internship.
                    </p>
                    <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
                      {studentAttendance.length > 0 ? (
                        studentAttendance.map((record) => (
                          <div
                            key={record.id}
                            className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                          >
                            <div className="flex items-center gap-2.5">
                              <CalendarCheck2 className="size-4 text-primary" />
                              <span className="text-sm text-ink">
                                {new Intl.DateTimeFormat("en", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }).format(new Date(record.date))}
                              </span>
                            </div>
                            <span className="text-[13px] font-medium capitalize text-ink-muted">
                              {record.status}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-ink-muted italic text-center py-2">
                          No attendance records logged yet.
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
