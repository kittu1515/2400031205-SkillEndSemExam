import { useState } from 'react'
import './App.css'

const students = [
  { id: 1, name: 'Aditi Rao', subject: 'Mathematics', marks: 95 },
  { id: 2, name: 'Ishaan Patel', subject: 'Physics', marks: 88 },
  { id: 3, name: 'Meera Singh', subject: 'Chemistry', marks: 92 },
  { id: 4, name: 'Rohan Verma', subject: 'Biology', marks: 84 },
  { id: 5, name: 'Sara Khan', subject: 'English', marks: 90 },
  { id: 6, name: 'Yash Mehta', subject: 'History', marks: 81 },
  { id: 7, name: 'Dia Roy', subject: 'Economics', marks: 87 },
  { id: 8, name: 'Kabir Arora', subject: 'Computer Science', marks: 97 },
  { id: 9, name: 'Neha Kulkarni', subject: 'Geography', marks: 83 },
  { id: 10, name: 'Vihaan Gupta', subject: 'Statistics', marks: 89 },
]

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const currentStudent = students[currentIndex]
  const canGoPrev = currentIndex > 0
  const canGoNext = currentIndex < students.length - 1

  const showPrevious = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const showNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, students.length - 1))
  }

  return (
    <main className="student-page">
      <header className="page-header">
        <h1>Student Marks Dashboard</h1>
        <p>
          Browse the marks of 10 students using the Previous and Next controls or scan the
          full list below.
        </p>
      </header>

      <section className="featured-card">
        <p className="progress">
          Student {currentIndex + 1} of {students.length}
        </p>
        <h2>{currentStudent.name}</h2>
        <p className="subject">{currentStudent.subject}</p>
        <p className="marks">
          <span>Marks</span>
          <strong>{currentStudent.marks}</strong>
        </p>
        <div className="controls">
          <button type="button" onClick={showPrevious} disabled={!canGoPrev}>
            Previous
          </button>
          <button type="button" onClick={showNext} disabled={!canGoNext}>
            Next
          </button>
        </div>
      </section>

      <section className="scoreboard">
        <h3>All Students</h3>
        <ul>
          {students.map((student, index) => (
            <li key={student.id} className={index === currentIndex ? 'active' : ''}>
              <span className="name">{student.name}</span>
              <span className="subject">{student.subject}</span>
              <span className="mark">{student.marks}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App
