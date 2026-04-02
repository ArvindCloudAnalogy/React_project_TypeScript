import { useState } from "react"

interface CounterProps {
  name: string;
  price: number;
}
const Counter = ({ name, price }: CounterProps) => {
    const [count, setCount] = useState<number >(0)

    return (
        <div>
            
            <h1>Count: {count}</h1>
            <h1>{name}</h1>
            <h2>{price}</h2>
            <button onClick={() => setCount(prev => prev + 1)}>
                Increment
            </button>
        </div>
    )
}

export default Counter