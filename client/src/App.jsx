import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import ApplicationTable from './components/ApplicationTable'
import AddApplication from './pages/AddApplication'
import Applications from './pages/Applications'
import Profile from './pages/Profile'

function App() {
 const [applications, setApplications] = useState([]);
 const[editingId,setEditingId]=useState(null);

  const editingApplication = applications.find(
    (application) => application.id === editingId
    );
    console.log("Editing ID:", editingId);
console.log("Applications:", applications);

  return (
    <DashboardLayout>
      <Routes>
            <Route
                path="/"
                element={
                    <Dashboard
                        applications={applications} setApplications={setApplications} editingId={editingId} setEditingId={setEditingId}/> }
                         />
            <Route
                path="/applications"
                element={
                    <Applications applications={applications} setApplications={setApplications} editingId={editingId} setEditingId={setEditingId}/>}
            />
            <Route
                path="/add-applications"
                element={
                    <AddApplication setApplications={setApplications} editingApplication={editingApplication} setEditingId={setEditingId}/> }
            />
            <Route path="/profile" element={<Profile />} />
        </Routes>
    </DashboardLayout>
);
}

export default App
