import React, { useEffect, useState } from 'react'
import markdown from 'react-markdown'
import MacWindows from './MacWindows';
import Markdown from 'react-markdown';


const Note = () => {

  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then(res => res.text())
      .then(text => setMarkdown(text))
  }, [])

  return (
    <MacWindows>
      <div className="note">
        {markdown ? <Markdown>{markdown}</Markdown> : <p>Loading...</p>}
      </div>
    </MacWindows>
  )
}

export default Note
