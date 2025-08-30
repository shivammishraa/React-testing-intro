import { useState } from 'react'
import Counter from './components/Counter'
import TodoApp from './components/TodoApp'
import LoginForm from './components/LoginForm'

function App() {

  return (
    <div className='text-3xl font-bold underline'>
      <Counter/>
      <hr class="border-t-4 border-black my-4" />
      <TodoApp/>
      <hr class="border-t-4 border-black my-4" />
      <LoginForm/>
    </div>
  )
}

export default App
