"use client"
import React, { useEffect, useState } from "react"
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  Timestamp,
} from "firebase/firestore"
import { db } from "@/Firestore/confiq"

const timeStringToTimestamp = (time: string) => {
  const [h, m] = time.split(":")
  const d = new Date()
  d.setHours(Number(h), Number(m), 0, 0)
  return Timestamp.fromDate(d)
}

const timestampToTimeString = (ts: Timestamp) =>
  ts?.toDate().toISOString().slice(11, 16)

const Edittable = () => {
  const [tasks, setTasks] = useState<any[]>([])
  const [editingID, setEditingID] = useState<string | null>(null)

  const [draft, setDraft] = useState({
    task: "",
    to: "",
    from: "",
  })

  const [newtask, setnewtask] = useState("")
  const [newto, setnewto] = useState("")
  const [newfrom, setnewfrom] = useState("")

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "timetable"))
      setTasks(
        snap.docs.map(d => ({
          id: d.id,
          ...d.data(),
        }))
      )
    }
    load()
  }, [])

  const startEdit = (t: any) => {
    setEditingID(t.id)
    setDraft({
      task: t.task,
      to: timestampToTimeString(t.to),
      from: timestampToTimeString(t.from),
    })
  }

  const saveEdit = async (id: string) => {
    const payload = {
      task: draft.task,
      to: timeStringToTimestamp(draft.to),
      from: timeStringToTimestamp(draft.from),
    }

    await updateDoc(doc(db, "timetable", id), payload)

    setTasks(tasks =>
      tasks.map(t => (t.id === id ? { ...t, ...payload } : t))
    )

    setEditingID(null)
  }

  const addTask = async () => {
    if (!newtask || !newto || !newfrom) return

    const payload = {
      task: newtask,
      to: timeStringToTimestamp(newto),
      from: timeStringToTimestamp(newfrom),
    }

    const ref = await addDoc(collection(db, "timetable"), payload)
    setTasks([...tasks, { id: ref.id, ...payload }])

    setnewtask("")
    setnewto("")
    setnewfrom("")
  }

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-6">
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <div className="text-center text-white space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Your Daily Flow
        </h1>
        <p className="text-blue-100">
          Stay focused. Stay ahead.
        </p>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map(t => (
          <div
            key={t.id}
            className="bg-white/90 backdrop-blur rounded-2xl p-5 shadow-xl transition hover:scale-[1.01]"
          >
            {editingID === t.id ? (
              <div className="space-y-4">
                <input
                  className="w-full text-lg font-semibold border-none bg-blue-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                  value={draft.task}
                  onChange={e =>
                    setDraft({ ...draft, task: e.target.value })
                  }
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="time"
                    className="bg-blue-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    value={draft.from}
                    onChange={e =>
                      setDraft({ ...draft, from: e.target.value })
                    }
                  />
                  <input
                    type="time"
                    className="bg-blue-50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                    value={draft.to}
                    onChange={e =>
                      setDraft({ ...draft, to: e.target.value })
                    }
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => saveEdit(t.id)}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingID(null)}
                    className="flex-1 bg-gray-100 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center">
                  <p className="text-xl font-bold text-gray-800">
                    {t.task}
                  </p>
                  <button
                    onClick={() => startEdit(t)}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="mt-3 flex gap-6 text-sm text-gray-600 font-medium">
                  <span>
                    ⏰ {t.from.toDate().toLocaleTimeString()}
                  </span>
                  <span>
                    ➜ {t.to.toDate().toLocaleTimeString()}
                  </span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Add New Task */}
      <div className="w-full max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-xl space-y-5">
  <h2 className="text-2xl font-bold text-black">
    Add New Task
  </h2>

  <input
    className="w-full bg-blue-50 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
    placeholder="What are you doing?"
    value={newtask}
    onChange={e => setnewtask(e.target.value)}
  />

  <div className="grid grid-cols-2 gap-3">
    <input
      type="time"
      className="bg-blue-50 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      value={newfrom}
      onChange={e => setnewfrom(e.target.value)}
    />
    <input
      type="time"
      className="bg-blue-50 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      value={newto}
      onChange={e => setnewto(e.target.value)}
    />
  </div>

  <button
    onClick={addTask}
    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
  >
    Add Task
  </button>
</div>

    </div>
  </div>
)

}

export default Edittable
