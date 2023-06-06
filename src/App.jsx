import { useState } from 'react'
import './App.css'
import CounterUseState from './components/CounterUseState'
import CounterUseReducer from './components/CounterUseReducer'

function App() {

  return (
    <>
    <h2>CounterUseState</h2>
    <CounterUseState />
    <h2>CounterUseReducer</h2>
    <CounterUseReducer />
    </>
  )
}

export default App
