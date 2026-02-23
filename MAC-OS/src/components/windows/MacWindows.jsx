import React from 'react'
import { Rnd } from 'react-rnd'
import "./macWindows.scss"

const MacWindows = ({children,width="40vw",height="60vh",windowName,setWindowState}) => {
  return (
    <div>
      <Rnd
      default={{
          width:width,
          height:height,
          x:300,
          y:50
      }}
      >
        <div className="window">

          <div className="nav">

            <div className="dots">
              <div onClick={()=>setWindowState(state=>({...state,[windowName]:false}))} className="dot red"></div>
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
