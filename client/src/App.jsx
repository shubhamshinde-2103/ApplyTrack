import { useState } from 'react'
import './App.css'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import ApplicationTable from './components/ApplicationTable'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <DashboardLayout>
      <Dashboard/>
    </DashboardLayout>
   
    </>
  )
}

export default App
