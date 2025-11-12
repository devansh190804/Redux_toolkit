import { useState } from 'react'
import './App.css'
import AddTodo from './Todo/AddTodo'
import Todo from './Todo/Todo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello jee kaise ho saree</h1>
      <AddTodo />
      <Todo />
    </>
  )
}

export default App
