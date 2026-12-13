import React from 'react'
import { useState } from 'react'

const Card = (props) => {
    const [count, setCount] = useState(0)
  return (
    <div>
        <h1>{props.name}</h1>
        <p>{props.paraph}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      <p>
        Count: {count}
      </p>
    </div>
  )
}

export default Card
