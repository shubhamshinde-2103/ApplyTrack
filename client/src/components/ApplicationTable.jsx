import StatusBadge from "./StatusBadge";

const applications = [
    {
        company: "Google",
        role: "Software Developer",
        status: "Applied",
        date: "16 Dec 2026"
    },
    {
        company: "Infosys",
        role: "React Developer",
        status: "Interview",
        date: "17 Dec 2026"
    },
    {
    company: "TCS",
    role: "Full Stack Intern",
    status: "Selected",
    date: "18 Dec 2026"
},
{
    company: "Wipro",
    role: "Web Developer",
    status: "Rejected",
    date: "19 Dec 2026"
},
{
    company: "Microsoft",
    role: "AI Intern",
    status: "Offer Received",
    date: "20 Dec 2026"
}
]
function ApplicationTable(){
    return(
        <>   
        <div className="bg-white rounded-sm shadow-sm border mt-8 overflow-x-auto">
            <h2 className="text-lg font-semibold p-5">Recent Applications</h2>
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b">
                    <th className="px-4 py-3 text-gray-500 text-sm">Company</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Role</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Status</th>
                    <th className="px-4 py-3 text-gray-500 text-sm">Applied Date</th>
                </tr>
            </thead>
            <tbody>
                {applications.map((application)=>(
                    <tr className="border-b hover:bg-gray-100 transition-colors" key={application}>
                        <td className="px-4 py-3 text-gray-700">{application.company}</td>
                        <td className="px-4 py-3 text-gray-700">{application.role}</td>
                        <td className="px-4 py-3 text-gray-700"><StatusBadge status={application.status}/></td>
                        <td className="px-4 py-3 text-gray-700">{application.date}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
        </>
    )
}
export default ApplicationTable;