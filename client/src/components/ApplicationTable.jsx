import StatusBadge from "./StatusBadge";
import { useState } from "react";

function ApplicationTable({ applications,setApplications,editingId,setEditingId,title = "Recent Applications" }){
    const [search,setSearch]=useState("");
    const[applicationStatus, setApplicationStatus]=useState("All");
    const [sortOrder,setSortOrder] =useState("newest")
    

    const filteredApplications = applications.filter((application)=>{
        return(
        (application.companyName.toLowerCase().includes(search.toLowerCase()) || application.role.toLowerCase().includes(search.toLowerCase()))  &&
        (applicationStatus === "All" || application.status === applicationStatus)
    )});
    
    const sortedApplications =[...filteredApplications].sort((a,b)=>{ //... we create copy of array so we prevent directly modifying the original array
        const dateA = new Date(a.applicationDate).getTime(); 
        const dateB = new Date(b.applicationDate).getTime();

        return sortOrder ==="newest" ? dateB - dateA : dateA - dateB;
    });

    function handleDelete(id){
        const updatedApplications = applications.filter(
    (application) => application.id !== id);
    setApplications(updatedApplications)
    }

    function handleEdit(id){
        setEditingId(id)
    } 
   
    return(
        <>   
        <div className="bg-white rounded-sm shadow-sm border mt-8 overflow-x-auto">
            <h2 className="text-lg font-semibold p-5">{title}</h2>
            <input type="text" placeholder="Search company or role..." className="w-full max-w-sm mx-5 mb-5 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={search} onChange={(e)=>setSearch(e.target.value)} />
            <select value={applicationStatus} onChange={(e)=>setApplicationStatus(e.target.value)}
                className="mx-5 mb-5 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="All">All</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Offer Received">Offer Received</option>
            </select>
            <select value={sortOrder} onChange={(e)=> setSortOrder(e.target.value)}
                className="mx-5 mb-5 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                <option value="newest">newest</option>
                <option value="oldest">oldest</option>
            </select>
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b">
                    <th className="px-4 py-3 text-gray-500 text-sm">Company</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Role</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Status</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Applied Date</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Action</th>
                </tr>
            </thead>
            <tbody>
                {filteredApplications.length ===0 ? (
                    <tr> 
                         <td colSpan="5">
                        No applications found. Add your first application to get started!
                   </td>
                    </tr>
                 ) :(
                sortedApplications.map((application)=>(
                    <tr className="border-b hover:bg-gray-100 transition-colors" key={application.id}>
                        <td className="px-4 py-3 text-gray-700">{application.companyName}</td>
                        <td className="px-4 py-3 text-gray-700">{application.role}</td>
                        <td className="px-4 py-3 text-gray-700"><StatusBadge status={application.status}/></td>
                        <td className="px-4 py-3 text-gray-700">{application.applicationDate}</td>
                        <td className="px-4 py-3 text-gray-700"><button type="button" onClick={()=>handleDelete(application.id)} className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-sm hover:bg-red-100 transition-colors">Delete</button>
                        <button type="button" onClick={()=>handleEdit(application.id)} className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-sm ml-2 hover:bg-blue-100 transition-colors">Edit</button></td>

                    </tr>
                ))
            )}
            </tbody>
        </table>
        </div>
        </>
    )
}
export default ApplicationTable;