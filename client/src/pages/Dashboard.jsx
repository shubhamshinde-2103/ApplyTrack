import DashboardCard from "../components/DashboardCard";
import ApplicationTable from "../components/ApplicationTable";
import StatusBadge from "../components/StatusBadge";


function Dashboard({applications, setApplications , editingId, setEditingId,title="Recent Applications"}){

    const stats = [
    { title: "Total Applications", count: applications.length },
    { title: "Applied", count: applications.filter((application) => application.status=="Applied").length },
    { title: "Interviews", count: applications.filter((application)=> application.status=="Interview").length },
    { title: "Offers", count: applications.filter((application)=> application.status=="Selected" || application.status=="Offer Received").length }
    ]
    return(
        <>
        <h1 className="font-bold text-2xl text-gray-800 mb-2">Dashboard Overview</h1>
        <p>Welcome back! Here's your application summary</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {stats.map((stat)=>(
               <DashboardCard key={stat.title} title={stat.title} count={stat.count}/>
            ))}
        </div>
        <div className="mt-8 mb-4">
            <h1 className="text-xl font-semibold ">Your Applications </h1>
            <p className="text-sm mt-1">Keep track of your recent job and internship applications.</p>
             <ApplicationTable applications={applications} setApplications={setApplications} editingId={editingId} setEditingId={setEditingId} />
        </div>
        </>
    )
}
export default Dashboard;
