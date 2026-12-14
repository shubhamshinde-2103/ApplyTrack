function DashboardCard({title,count}){
    return(
        <div className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-200">
            <h3 className="text-gray-500 text-sm">{title}</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{count}</p>
        </div>
    )
}
export default DashboardCard;