import { useState } from "react";
import { useEffect } from "react";
function AddApplication({setApplications,editingApplication,setEditingId}){
    console.log("Editing application:", editingApplication);
    const [companyName,setCompanyName] = useState(editingApplication ? editingApplication.companyName : "");
    const [role,setRole] = useState(editingApplication ? editingApplication.role : "");
    const [location, setLocation] = useState(editingApplication ? editingApplication.location : "");
    const [status,setStatus] =useState(editingApplication ? editingApplication.status : "");
    const [applicationDate, setApplicationDate] = useState(editingApplication ? editingApplication.applicationDate : "");
    const [jobLink, setJobLink] = useState(editingApplication ? editingApplication.jobLink : "");
    const [notes, setNotes] = useState(editingApplication ? editingApplication.notes : "");

    useEffect(()=>{
        if(editingApplication){
            setCompanyName(editingApplication.companyName) , setRole(editingApplication.role),setLocation(editingApplication.location),setStatus(editingApplication.status),setApplicationDate(editingApplication.applicationDate),setJobLink(editingApplication.jobLink),setNotes(editingApplication.notes)
        }
    },[editingApplication]);

    function handleSubmit(e) {
    e.preventDefault();

    const applicationData = {
       id: editingApplication? editingApplication.id : Date.now(),
    companyName,role,location,status,applicationDate,jobLink,notes
    };

    if (editingApplication) {
    setApplications((prevApplications) =>
        prevApplications.map((application) =>
            application.id === editingApplication.id
                ? applicationData
                : application
        ),
        setEditingId(null)
    );
    } else {
    setApplications((prevApplications) => [
        ...prevApplications,
        applicationData
    ]);
    }
    

    setCompanyName("");
    setRole("");
    setLocation("");
    setStatus("Applied");
    setApplicationDate("");
    setJobLink("");
    setNotes("");
    }

    function handleCancel(){
        setCompanyName("");
        setRole("");
        setLocation("");
        setStatus("Applied");
        setApplicationDate("");
        setJobLink("");
        setNotes("");

        setEditingId(null);
    }
    return(
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Application</h1>
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input type="text" required value={companyName} onChange={(e)=> setCompanyName(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Role</label>
                <input type="text" required value={role} onChange={(e)=> setRole(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input type="text" value={location} onChange={(e)=> setLocation(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Application Status</label>
                <select value={status} onChange={(e)=> setStatus(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                    <option value="">Select Options</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Offer Received">Offer Received</option>
                </select>
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Application Date</label>
                <input type="date" value={applicationDate} onChange={(e) => setApplicationDate(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
             <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Link</label>
                <input type="url" value={jobLink} onChange={(e) => setJobLink(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Add a Note</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full border rounded-lg px-3 py-2 resize-y"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-5 py-2 hover:bg-blue-700 rounded-lg">{editingApplication ?"Update Apllication" : "Add Application"}</button>
            <button type="button" onClick={handleCancel} className="bg-gray-600 text-white px-5 py-2 hover:bg-gray-700 rounded-lg">Cancel</button>
            </form>
        </div>
    )
}
export default AddApplication;