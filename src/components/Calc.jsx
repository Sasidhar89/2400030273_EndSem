import React, { useEffect, useState } from 'react'

const Calc = () => {
    const[value,setValue]=useState('');
  return (
    <div>
        <h1 style={{backgroundColor="orangered"}}>Basic Calc Application:</h1>
      <form action="">
        <div>
            <input type="text" value={value} />
        </div>
        <div>
             <input type="button" value="AC" onClick={e=>setValue('')} /> &nbsp; 
             <input type="button" value="DEL" onClick={e=>setValue(value.slice(0,-1))} /> &nbsp;
             <input type="button" value="." onClick={e=>setValue(value + e.target.value)} /> &nbsp;
             <input type="button" value="/" onClick={e=>setValue(value + e.target.value)} /> &nbsp;
        </div>
        <div>
             <input type="button" value="7" onClick={e=>setValue(value + e.target.value)} /> &nbsp;
             <input type="button" value="8" onClick={e=>setValue(value + e.target.value)} /> &nbsp;
             <input type="button" value="9" onClick={e=>setValue(value + e.target.value)} /> &nbsp;
             <input type="button" value="*" onClick={e=>setValue(value + e.target.value)} /> &nbsp;
        </div>
        
      </form>
    </div>
  )
}

export default Calc
