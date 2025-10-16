import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Sidebar({ sideBarMenu }) {
  return (
    <div className="min-h-screen w-64 bg-gray-900 text-white flex flex-col">
        {/* Header  */}
        <Link to="/" className="p-4 text-2xl text-white hover:text-white font-bold border-b border-gray-700">
            Anime.js Example
        </Link>

        {/* Menu  */}
        <nav className="flex-1 p-4 space-y-2">
            {sideBarMenu?.map(({id, name, url}) => (
                <NavLink key={id} to={url} className={({ isActive }) => (`flex text-white hover:text-white items-center p-2 rounded-lg ${isActive ? "bg-gray-700 font-semibold" : "hover:bg-gray-800"} `)}>
                    <span className="ml-2">{name}</span>
                </NavLink>
            ))}
        </nav>

    </div>
  )
}

export default Sidebar