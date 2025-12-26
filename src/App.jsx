import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Tasks } from './tasks/tasks'
import { TitleSync } from './1titleSync'
import { Timer } from './timer/timer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Timer />
      {/* <Tasks /> */}
      {/* <TitleSync /> */}
    </>
  )
}

export default App
