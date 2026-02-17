import React from 'react'

const DateAndTime = () => {
    const now  = new Date();
    
    const formatted = now.toLocaleString("en-US",{
        weekday:"short",
        month:"short",
        day:"numeric",
        hour:"numeric",
        minute:"2-digit",
        hour12:true
    });
    
  return (
    <div>
      {formatted.replaceAll(",","")}
    </div>
  )
}

export default DateAndTime
