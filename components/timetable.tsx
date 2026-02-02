"use client"
import React, { useEffect, useState } from "react"
import { collection, getDocs, Timestamp } from "firebase/firestore"
import { db } from "@/Firestore/confiq"
import Link from "next/link"

type Task = {
  id: string
  task: string
  from: Timestamp
  to: Timestamp
}

const Timetable = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const loadTimeTable = async () => {
    try {
      const snap = await getDocs(collection(db, "timetable"))
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Task[]

      // Sort chronologically
      data.sort((a, b) => a.from.toDate().getTime() - b.from.toDate().getTime())
      setTasks(data)
    } catch (err) {
      console.error("Failed to load timetable:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTimeTable()
  }, [])

  const formatTime = (ts?: Timestamp) =>
    ts ? ts.toDate().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "-"

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-blue-600 font-semibold">
        Loading timetable...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-6">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center text-white gap-4 md:gap-0">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Today’s Timetable
            </h1>
            <p className="text-blue-100 mt-1">
              Your day, mapped out cleanly
            </p>
          </div>

          <Link
            href="/edit"
            className="bg-white text-blue-600 px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-50 transition"
          >
            Edit Timetable
          </Link>
        </div>

        {/* Timeline */}
        <div className="bg-white/95 backdrop-blur rounded-3xl p-6 shadow-2xl">
          {tasks.length === 0 && (
            <div className="text-center text-gray-500 py-10">
              No tasks scheduled today
            </div>
          )}

          <div className="relative pl-12 md:pl-20">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-20 top-0 bottom-0 w-[2px] bg-blue-100" />

            <div className="space-y-8">
              {tasks.map(task => (
                <div key={task.id} className="flex gap-6 items-start">

                  {/* Time Column */}
                  <div className="w-20 text-right text-sm font-semibold text-blue-600">
                    {formatTime(task.from)}
                  </div>

                  {/* Dot */}
                  <div className="relative z-10">
                    <div
                      className="w-4 h-4 rounded-full bg-blue-600 ring-4 ring-blue-100"
                      title={task.task}
                    />
                  </div>

                  {/* Task Card */}
                  <div className="flex-1 bg-blue-50 rounded-2xl p-4 shadow-sm">
                    <p className="text-lg font-bold text-gray-800">{task.task}</p>
                    <p className="mt-1 text-sm font-medium text-gray-600">
                      {formatTime(task.from)} → {formatTime(task.to)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Timetable
