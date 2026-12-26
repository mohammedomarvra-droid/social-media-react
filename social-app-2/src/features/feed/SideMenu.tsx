import { NavLink } from 'react-router-dom'
import { Decode } from '../../utils/decode-fun'

export default function SideMenu() {
    const links = [
        { to: `/profile/${Decode()}`, label: 'My Profile' },
        { to: '/my-posts', label: 'My Posts' },
        { to: '/saved', label: 'Saved' },
    ]

    return (
        <nav className="fixed top-20 left-4 z-10 w-48 p-2 bg-white dark:bg-gray-800 border rounded-lg shadow-sm">
            {links.map(link => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                        `block px-3 py-2 rounded text-sm font-medium ${isActive
                            ? 'bg-blue-50 text-blue-700 dark:bg-gray-700 dark:text-blue-400'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'}`
                    }
                >
                    {link.label}
                </NavLink>
            ))}
        </nav>
    )
}