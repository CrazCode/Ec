import { useState, useEffect } from 'react';
import './Time.css'

function Time() {
  const [days, setDays] = useState(3 * 24 * 60 * 60 * 1000);
  const [hours, setHours] = useState(23 * 60 * 60 * 1000);
  const [minutes, setMinutes] = useState(19 * 60 * 1000);
  const [seconds, setSeconds] = useState(56 * 1000);

  // useEffect(
  //   () => {setTimeout(() => {setSeconds(seconds => seconds - 1000)},1000)}
  //   ,[seconds]
  // )
  
  // console.log(seconds, minutes)
  return(
    <div className="Time__time">
      <div>
        <p>Days</p>
        <p>0{Math.round(days /24/60/60/1000)}</p>
      </div>
      <div>:</div>
      <div>
        <p>Hours</p>
        <p>{Math.round(hours / 60 / 60 /1000)}</p>
      </div>
      <div>:</div>
      <div>
        <p>Minutes</p>
        <p>{Math.round(minutes / 60 /1000)}</p>
      </div>
      <div>:</div>
      <div>
        <p>Seconds</p>
        <p>{seconds / 1000}</p>
      </div>
    </div>
  )
}

export default Time