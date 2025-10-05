import './index.css';
import { useState } from 'react';
import RootLayout from './routes/RootLayout';
import Home from './routes/Home';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2 className="text-2xl text-blue-500">Hello World</h2>
    </>
  )
}

export default App
