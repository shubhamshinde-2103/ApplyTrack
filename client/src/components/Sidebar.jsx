import { NavLink } from "react-router-dom";
const navigation = [ {name:"Dashboard",path:"/"},{name:"Applications", path:"/applications"},{name:"Add Application",path:"/add-applications"},{name:"Profile",path:"/profile"}]
function Sidebar(){
    return(
        <aside className="w-64 min-h-screen bg-gray-700 text-white p-5">
            <ul className="space-y-5">
                {navigation.map((item) => (
    <li key={item.name}>
        <NavLink
            to={item.path}
            className={({ isActive }) =>
                `block px-3 py-2 rounded-lg transition-colors ${
                    isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-700"
                }`
            }
        >
            {item.name}
        </NavLink>
    </li>
    ))}
            </ul>
        </aside>
    )
}
export default Sidebar;




