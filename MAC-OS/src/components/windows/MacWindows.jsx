import React from 'react'
import { Rnd } from 'react-rnd'
import "./macWindows.scss"

const MacWindows = ({children}) => {
  return (
    <div>
      <Rnd
      default={{
          width:"40vw",
          height:"60vh",
          x:300,
          y:50
      }}
      >
        <div className="window">

          <div className="nav">

            <div className="dots">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>

            <div className="title"><p>parasmahajan - zsh</p></div>
          </div>
          <div className="main-content">
            {children}
          </div>
        </div>
      </Rnd>
    </div>
  )
}

export default MacWindows
