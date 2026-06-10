import { useState } from 'react'

function App() {

const [fromStation, setFromStation] = useState("")
const [toStation, setToStation] = useState("")
const [journeyDate, setJourneyDate] = useState("")

const [schedules, setSchedules] = useState([]);

async function handleSearch() {
  const url =
 `http://localhost:8080/schedules?from=${fromStation}&to=${toStation}&date=${journeyDate}`;

  const response = await fetch(url);

  const data = await response.json();

  setSchedules(data);

  console.log(data);
}

  return (
    <div>
      <h1>RailEasy</h1>

      <p>From: {fromStation}</p>
      <p>To: {toStation}</p>
      <p>Date: {journeyDate}</p>

      <input type="text" 
      placeholder="From Station" 
      value={fromStation}
      onChange={(e) => setFromStation(e.target.value)} />
      <br /><br />

      <input type="text" 
      placeholder="To Station" 
      value={toStation}
      onChange={(e) => setToStation(e.target.value)} />
      <br /><br />

      <input type="date" 
      value={journeyDate}
      onChange={(e) => setJourneyDate(e.target.value)} />
      <br /><br />

      <button onClick={handleSearch}>
        Search
      </button>

       <hr />
        {schedules.map((schedule) => (
        <div key={schedule.scheduleId}>

          <h3>{schedule.train.trainName}</h3>

          <p>
            Train Number: {schedule.train.trainNumber}
          </p>

          <p>
            From: {schedule.fromStation}
          </p>

          <p>
            To: {schedule.toStation}
          </p>

          <p>
            Departure: {schedule.departureTime}
          </p>

          <p>
            Arrival: {schedule.arrivalTime}
          </p>

          <hr />

        </div>
      ))}



    </div>
  )
}


export default App