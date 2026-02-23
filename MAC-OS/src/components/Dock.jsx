import React from 'react'
import "./dock.scss"
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Dock = ({ windowState, setWindowState }) => {
  return (
    <footer className='dock'>
      <div
        onClick={() => { setWindowState(state => ({ ...state, github: true })) }}
        className="icon github"><img src="/doc-icons/github.svg" alt="" /></div>
      <div
        onClick={() => { setWindowState(state => ({ ...state, note: true })) }}
        className="icon note"><img src="/doc-icons/note.svg" alt="" /></div>
      <div
        onClick={() => { setWindowState(state => ({ ...state, resume: true })) }}
        className="icon pdf"><img src="/doc-icons/pdf.svg" alt="" /></div>
      <div
        onClick={() => { window.open("https://calendar.google.com/", "_blank") }}
        className="icon calender"><img src="/doc-icons/calender.svg" alt="" /></div>
      <div
        onClick={() => { setWindowState(state => ({ ...state, spotify: true })) }}
        className="icon spotify"><img src="/doc-icons/spotify.svg" alt="" /></div>
      <div
        onClick={() =>
        (window.location.href =
          "mailto:mahajanparas912@gmail.com?subject=Contact from Portfolio&body=Hello Paras,")
        }
        className="icon mail"
      >
        <img src="/doc-icons/mail.svg" alt="mail" />
      </div>
      <div
        onClick={() => { window.open("https://google.com", "_blank") }}
        className="icon link"><img src="/doc-icons/link.svg" alt="" /></div>
      <div
        onClick={() => { setWindowState(state => ({ ...state, cli: true })) }}
        className="icon cli"><img src="/doc-icons/cli.svg" alt="" /></div>
    </footer>
  )
}

export default Dock
