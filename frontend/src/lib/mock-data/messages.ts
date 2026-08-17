export interface Message {
  id: string
  senderId: string
  text: string
  timestamp: string // ISO string
}

export interface ChatThread {
  id: string
  participants: string[] // array of user IDs
  messages: Message[]
}

export const mockThreads: ChatThread[] = [
  {
    id: "thread-student-mentor-1",
    participants: ["student-001", "mentor-001"],
    messages: [
      {
        id: "msg-1",
        senderId: "mentor-001",
        text: "Hi Aarav, how is your Product Design internship going at Northstar Technologies?",
        timestamp: "2026-08-16T10:00:00Z",
      },
      {
        id: "msg-2",
        senderId: "student-001",
        text: "Hello Dr. Neha! It is going really well. I am currently working on the UI mockups for their core client dashboard.",
        timestamp: "2026-08-16T10:15:00Z",
      },
      {
        id: "msg-3",
        senderId: "mentor-001",
        text: "Excellent. Have you updated your weekly milestones for review on TrackWise?",
        timestamp: "2026-08-16T10:20:00Z",
      },
      {
        id: "msg-4",
        senderId: "student-001",
        text: "Yes, I submitted the Wireframe Design milestone yesterday. Please check when you get a chance.",
        timestamp: "2026-08-16T10:30:00Z",
      },
    ],
  },
  {
    id: "thread-student-industry-1",
    participants: ["student-001", "industry-001"],
    messages: [
      {
        id: "msg-5",
        senderId: "industry-001",
        text: "Hi Aarav, the initial wireframes look clean. Can you prepare the interactive prototype by Thursday?",
        timestamp: "2026-08-15T09:30:00Z",
      },
      {
        id: "msg-6",
        senderId: "student-001",
        text: "Hi Rohan, yes! I'm working on the Figma interactive prototype today. I should have it ready by Wednesday evening.",
        timestamp: "2026-08-15T11:45:00Z",
      },
      {
        id: "msg-7",
        senderId: "industry-001",
        text: "Great. Don't forget to check in on the portal daily for attendance verification.",
        timestamp: "2026-08-15T12:00:00Z",
      },
    ],
  },
  {
    id: "thread-student-mentor-2",
    participants: ["student-002", "mentor-001"],
    messages: [
      {
        id: "msg-8",
        senderId: "mentor-001",
        text: "Isha, I noticed you haven't uploaded the proof link for your Frontend Project Setup milestone.",
        timestamp: "2026-08-17T09:00:00Z",
      },
      {
        id: "msg-9",
        senderId: "student-002",
        text: "Apologies, Dr. Neha. I had some repository access issues early on, but I've resolved them now. I've just updated the proof link in the dashboard.",
        timestamp: "2026-08-17T09:15:00Z",
      },
      {
        id: "msg-10",
        senderId: "mentor-001",
        text: "Thanks for the update. I will review and verify it shortly.",
        timestamp: "2026-08-17T09:20:00Z",
      },
    ],
  },
  {
    id: "thread-student-industry-2",
    participants: ["student-002", "industry-001"],
    messages: [
      {
        id: "msg-11",
        senderId: "industry-001",
        text: "Welcome to the Frontend team, Isha! Did you get a chance to clone the repository and run the setup?",
        timestamp: "2026-08-16T14:00:00Z",
      },
      {
        id: "msg-12",
        senderId: "student-002",
        text: "Yes, Rohan! The project is running locally now. I've started checking out the UI component hierarchy.",
        timestamp: "2026-08-16T14:45:00Z",
      },
      {
        id: "msg-13",
        senderId: "industry-001",
        text: "Awesome. Reach out to the team on Slack or here if you run into any build issues.",
        timestamp: "2026-08-16T15:00:00Z",
      },
    ],
  },
  {
    id: "thread-mentor-industry-1",
    participants: ["mentor-001", "industry-001"],
    messages: [
      {
        id: "msg-14",
        senderId: "mentor-001",
        text: "Hello Mr. Rohan, I hope our students Aarav and Isha are doing well at Northstar Technologies.",
        timestamp: "2026-08-14T10:00:00Z",
      },
      {
        id: "msg-15",
        senderId: "industry-001",
        text: "Hello Dr. Neha. Yes, both are very proactive. Aarav's designs are solid and Isha is catching up fast on the Next.js workflow.",
        timestamp: "2026-08-14T11:30:00Z",
      },
      {
        id: "msg-16",
        senderId: "mentor-001",
        text: "That's wonderful to hear. Thank you for marking their attendance and helping with the milestone verifications.",
        timestamp: "2026-08-14T12:00:00Z",
      },
      {
        id: "msg-17",
        senderId: "industry-001",
        text: "My pleasure. The TrackWise platform makes it quite easy to stay aligned on their progress.",
        timestamp: "2026-08-14T12:15:00Z",
      },
    ],
  },
]
