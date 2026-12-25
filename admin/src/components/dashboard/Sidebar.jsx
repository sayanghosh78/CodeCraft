import { useState } from "react"
import { NavLink } from "react-router";

const Sidebar = () => {

    const [isExpand, setIsExpand] = useState(true);
    
  return (
    <div className={`
        min-h-screen bg-black text-white fixed
        ${isExpand 
            ? 'w-60'
            : 'w-16'
        }
        
    `}>
        <nav className="flex flex-col">
          <NavLink>Dashboard</NavLink>
          <NavLink>Course</NavLink>
        </nav>
    </div>
  )
}

export default Sidebar