import DashboardCard from "../components/DashboardCard";
import ApplicationTable from "../components/ApplicationTable";
import StatusBadge from "../components/StatusBadge";
const stats = [
    { title: "Total Applications", count: 25 },
    { title: "Applied", count: 15 },
    { title: "Interviews", count: 5 },
    { title: "Offers", count: 2 }
]

function Dashboard(){
    return(
        <>
        <h1 className="font-bold text-2xl text-gray-800 mb-2">Dashboard Overview</h1>
        <p>Welcome back! Here's your application summary</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {stats.map((stat)=>(
               <DashboardCard key={stat} title={stat.title} count={stat.count}/>
            ))}
        </div>
        <div className="mt-8 mb-4">
            <h1 className="text-xl font-semibold ">Your Applications </h1>
            <p className="text-sm mt-1">Keep track of your recent job and internship applications.</p>
             <ApplicationTable/>
        </div>
        </>
    )
}
export default Dashboard;
