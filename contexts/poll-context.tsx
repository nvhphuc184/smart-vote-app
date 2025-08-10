"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Poll {
  id: string
  title: string
  description: string
  options: string[]
  votes: number[]
  createdBy: string
  createdAt: Date
  endDate: Date
  isActive: boolean
  category: string
}

interface PollContextType {
  polls: Poll[]
  createPoll: (poll: Omit<Poll, "id" | "votes" | "createdAt">) => void
  vote: (pollId: string, optionIndex: number) => void
  updatePoll: (pollId: string, updates: Partial<Poll>) => void
  deletePoll: (pollId: string) => void
}

const PollContext = createContext<PollContextType | undefined>(undefined)

// Mock data
const initialPolls: Poll[] = [
  {
    id: "1",
    title: "Best Programming Language for 2024",
    description: "Vote for the programming language you think will dominate in 2024",
    options: ["JavaScript", "Python", "TypeScript", "Go", "Rust"],
    votes: [45, 67, 23, 12, 18],
    createdBy: "admin",
    createdAt: new Date("2024-01-15"),
    endDate: new Date("2024-12-31"),
    isActive: true,
    category: "Technology",
  },
  {
    id: "2",
    title: "Favorite Food Cuisine",
    description: "What is your favorite type of cuisine?",
    options: ["Italian", "Chinese", "Mexican", "Indian", "Japanese"],
    votes: [34, 28, 41, 19, 33],
    createdBy: "user",
    createdAt: new Date("2024-01-10"),
    endDate: new Date("2024-06-30"),
    isActive: true,
    category: "Food",
  },
  {
    id: "3",
    title: "Remote Work Preference",
    description: "How do you prefer to work?",
    options: ["Fully Remote", "Hybrid", "Office Only", "Flexible"],
    votes: [89, 156, 23, 67],
    createdBy: "admin",
    createdAt: new Date("2024-01-05"),
    endDate: new Date("2024-03-31"),
    isActive: false,
    category: "Work",
  },
]

export function PollProvider({ children }: { children: ReactNode }) {
  const [polls, setPolls] = useState<Poll[]>(initialPolls)

  const createPoll = (pollData: Omit<Poll, "id" | "votes" | "createdAt">) => {
    const newPoll: Poll = {
      ...pollData,
      id: Date.now().toString(),
      votes: new Array(pollData.options.length).fill(0),
      createdAt: new Date(),
    }
    setPolls((prev) => [newPoll, ...prev])
  }

  const vote = (pollId: string, optionIndex: number) => {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id === pollId) {
          const newVotes = [...poll.votes]
          newVotes[optionIndex] += 1
          return { ...poll, votes: newVotes }
        }
        return poll
      }),
    )
  }

  const updatePoll = (pollId: string, updates: Partial<Poll>) => {
    setPolls((prev) => prev.map((poll) => (poll.id === pollId ? { ...poll, ...updates } : poll)))
  }

  const deletePoll = (pollId: string) => {
    setPolls((prev) => prev.filter((poll) => poll.id !== pollId))
  }

  return (
    <PollContext.Provider value={{ polls, createPoll, vote, updatePoll, deletePoll }}>{children}</PollContext.Provider>
  )
}

export function usePolls() {
  const context = useContext(PollContext)
  if (context === undefined) {
    throw new Error("usePolls must be used within a PollProvider")
  }
  return context
}
