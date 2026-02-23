import React from 'react'
import MacWindows from './MacWindows'
import "./spotify.scss"

const Spotify = ({windowName,setWindowState}) => {
  return (
     <MacWindows width='25vw' windowName={windowName} setWindowState={setWindowState}>
        <div className="spotify-window">
            <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/65blEH9zO10IYSzoChwxXG?utm_source=generator&theme=0" width="100%" height="352" frameborder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
     </MacWindows>
  )
}

export default Spotify
