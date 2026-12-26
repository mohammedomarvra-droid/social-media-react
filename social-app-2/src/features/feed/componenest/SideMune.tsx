import { NavLink } from 'react-router-dom'
import { Decode } from '../../../utils/decode-fun'
import { CiSaveDown2, CiUser, CiViewList } from "react-icons/ci";

export default function SideMenu() {
    const links = [
        { to: `/profile/${Decode()}`, label: 'My Profile', icon: <CiUser /> },
        { to: '/myposts', label: 'My Posts', icon: <CiViewList /> },
        { to: '/saved', label: 'Saved', icon: <CiSaveDown2 /> },
    ]

    return (
        <nav className="fixed top-20 z-10 w-60 p-4 bg-white dark:bg-gray-800 border rounded-lg shadow">
            {links.map(link => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded text-lg shadow font-medium ${isActive
                            ? 'bg-blue-50 text-blue-700 dark:bg-gray-700 dark:text-blue-400'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'}`
                    }
                >
                    <span className="text-2xl text-cyan-400">{link.icon}</span>
                    {link.label}
                </NavLink>
            ))}
        </nav>
    )
}