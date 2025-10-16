import React, { useState,useEffect } from 'react'

const Fourth = () => {
    setX(200);
    const[x,setX]=useState(100);
    const[str,setStr]=useState("my name is sasidhar");
    const[bool,setBool]=useState(true);
  return (
    <div>
      <p>{x}</p>
      <p>{str}</p>
      <p>{str.slice(0,4)}</p>
      <p>{JSON.stringify(bool)}</p>
    </div>
  )
}

export default Fourth