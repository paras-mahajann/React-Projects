import React, { useEffect, useState } from 'react'
import markdown from 'react-markdown'
import MacWindows from './MacWindows';
import SyntaxHighlighter from 'react-syntax-highlighter';
import Markdown from 'react-markdown';
import "./note.scss";
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';


const Note = ({windowName,setWindowState}) => {

  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then(res => res.text())
      .then(text => setMarkdown(text))
  }, [])

  return (
    <MacWindows windowName={windowName} setWindowState={setWindowState}>
      <div className="note-window">
        {markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markdown}</SyntaxHighlighter> : <p>Loading...</p>}
      </div>
    </MacWindows>
  )
}

export default Note
