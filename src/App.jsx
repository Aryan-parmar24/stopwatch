import { useState } from 'react'
import { useRef } from 'react'

import './App.css'



function App() {
  const [count, setCount] = useState(0)

  //time calculation 
  const seconds = count % 60
  const minutes = Math.floor(count / 60) % 60
  const hours = Math.floor(count / 3600)

   const format = (num) => String(num).padStart(2, '0')

  const ref=useRef(null);

  function handleStart() {
    if (ref.current!==null)
       return;
    ref.current = setInterval(() => {
      setCount((count) => count + 1)
    }, 1000)
    
  }

  function handleStop() {
    clearInterval(ref.current);
    ref.current = null;
  }

  function handleReset() {
    clearInterval(ref.current);
    ref.current = null;
    setCount(0);

  }

  return (
    
    <div className='container'>
      <div>
        STOP WATCH
      </div>
      <h1>{format(hours)} : {format(minutes)} : {format(seconds)}</h1>
      <button className="btn" onClick={handleStart}>
        start
      </button>
      <button className="btn" onClick={handleStop}>
        stop
      </button>
      <button className="btn" onClick={handleReset}>
        reset
      </button>
    </div>
  )
}

export default App
