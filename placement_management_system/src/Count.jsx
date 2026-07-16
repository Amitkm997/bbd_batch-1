
import { useState } from "react";
function Count(){
        // const[initialStateValue,setUpFuntion]=useState(initialValue)
        const[count,setCount]=useState(0);
        console.log(count)
    return (
        <>
           <h1>This is a Counter app</h1>
           <h3>Count:{count}</h3>
           <button onClick={()=>setCount(count+1)}>Increment</button>
        </>
    )
}

export default Count;