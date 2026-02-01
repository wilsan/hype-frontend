import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<div className="p-4"><h1>Welcome to Hype Frontend</h1></div>} />
      {/* Add more routes here */}
    </Routes>
  )
}

export default App
