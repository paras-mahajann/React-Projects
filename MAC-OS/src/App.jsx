import React from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import MacWindows from './components/windows/MacWindows'

const App = () => {
  return (
    <main>
      <Nav/>
      <Dock/>
      <MacWindows>
        <h1>hello</h1>
      </MacWindows>
    </main>
  )
}

export default App
