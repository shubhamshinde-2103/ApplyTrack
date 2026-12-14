const navigation = ["Dashboard","Applications","Add Application","Profile","Logout"]
function Sidebar(){
    return(
        <aside className="w-64 min-h-screen bg-gray-700 text-white p-5">
            <ul className="space-y-5">
                {navigation.map((item)=>(
                 <li className="px-3 py-2 rounded-lg hover:bg-gray-400 transition cursor-pointer" key={item}>{item}</li>
                ))}
            </ul>
        </aside>
    )
}
export default Sidebar;




