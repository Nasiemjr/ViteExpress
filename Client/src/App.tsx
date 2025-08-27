import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [serverMessage, setServerMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchServerData = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/data')
      const data = await response.json()
      setServerMessage(data.message + ' (at ' + data.timestamp + ')')
    } catch (error) {
      setServerMessage('Error connecting to server')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={fetchServerData} disabled={loading}>
          {loading ? 'Loading...' : 'Call Server'}
        </button>
        {serverMessage && <p>{serverMessage}</p>}
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
