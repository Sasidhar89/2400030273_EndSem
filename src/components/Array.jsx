import React, { useState,useEffect } from 'react'

const Array = () => {
    const[obj,setObj]=useState({"key1":"Sasidhar","key2":1111});
  return (
    <div>
      <p>{obj.key1}</p>
      <p>{obj.key2}</p>
    </div>
  )
}

export default Array
