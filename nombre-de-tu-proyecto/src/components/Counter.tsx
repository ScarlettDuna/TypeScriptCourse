import { useState } from "react";

const Counter = () => {
    const [count, setcount] = useState<number>(1)
    return (
        <>
        <h3>Count is {count}</h3>
        <button onClick={()=> setcount(prev => prev + 1)}>+</button>
        <button onClick={()=> setcount(prev => prev - 1)}>-</button>
        </>
    )
}

export default Counter;