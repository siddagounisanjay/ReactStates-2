import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './Form'
import Commentsform from './Commentsform'
import Comment from './Comment'
import Counter from './Counter'
import Joker from './Joker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Form></Form> */}
      {/* <Commentsform></Commentsform> */}
      {/* <Comment></Comment> */}
      {/* <Counter></Counter> */}
      <Joker/>
    </>      
  )
}

export default App
