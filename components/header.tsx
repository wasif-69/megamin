"use client"
import React from "react"

const TimetablePage = () => {
  return (
    <div className="w-full bg-blue-600 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 tracking-tight">
          Today’s Timetable
        </h1>
        <p className="text-blue-600 font-medium italic text-lg md:text-xl mt-4">
          “Small steps every day lead to big results.”
        </p>
        <p className="text-blue-600 text-base md:text-lg mt-2">
          Plan your day, stay focused, and crush your goals!
        </p>
      </div>
    </div>
  )
}

export default TimetablePage
