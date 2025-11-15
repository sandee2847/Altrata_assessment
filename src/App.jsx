import { useState } from 'react'
import './App.css'
import Calendar from '../components/Calendar'


function App() {
  const [dateValue, setDateValue] = useState("12/12/1966")

  const handleDateChange = (e) => {
    const date_value = e.target.value
    const [year, month, date] = date_value.split("-")
    const change_date_format = `${date}/${month}/${year}`
    setDateValue(change_date_format)
  }

  return (
    <div>
      <input
        type="date"
        onChange={handleDateChange}
        className="border border-gray-300 rounded px-3 mb-5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <Calendar new_date={dateValue} />
    </div>
  )
}

export default App
