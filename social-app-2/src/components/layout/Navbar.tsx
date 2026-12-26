
import {
    Avatar,
    Dropdown,
    DropdownDivider,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Decode } from "../../utils/decode-fun";
import { useQuery } from "@tanstack/react-query"
import { getNotifcationCount } from "../../Notifcation/api/get-notify-count.api";
import { Link, NavLink, useNavigate } from "react-router-dom";
export function NavbarCom() {

    const { data } = useQuery({ queryKey: ['notifyCount'], queryFn: getNotifcationCount })
    const count = data?.data.unreadCount ?? 0


    const context = useContext(AuthContext)

    const navigate = useNavigate()

    if (!context)
        throw new Error()
    const { user, setUser, setLogin } = context

    function logOut() {
        localStorage.removeItem('userToken')
        localStorage.removeItem('userData')
        setLogin('')
        setUser(null)
        navigate('/')
    }





    const userId = Decode()


    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `block rounded-lg px-4 py-2 text-lg font-semibold transition-colors ${isActive
            ? "bg-blue-600 text-white"
            : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-700"}`;
        

    return (
        <Navbar fluid rounded>
            <Link  to="/feed" className="ms-4 md:ms-10">
                <span className="text-2xl font-extrabold tracking-tight text-blue-600">
                    Social App
                </span>
            </Link>
            <div className="flex md:order-2">
                <Dropdown
                    arrowIcon={false}
                    inline
                    label={
                        <Avatar alt="User settings" img="" rounded />
                    }
                >
                    {user && <DropdownHeader>
                        <span className="block text-sm">{user?.username}</span>
                        <span className="block truncate text-sm font-medium">{user?.email}</span>
                    </DropdownHeader>}
                    <DropdownItem><Link to={`/profile/${userId}`}>profile</Link></DropdownItem>
                    <DropdownItem>Settings</DropdownItem>
                    <DropdownDivider />
                    <DropdownItem as={Link} to="/change-password">Change password</DropdownItem>
                    <DropdownItem onClick={logOut}>log out</DropdownItem>
                </Dropdown>
                <NavbarToggle />
            </div>
            <NavbarCollapse>
                <NavLink to="/feed" className={linkClass}>Feed</NavLink>
                <NavLink to={`/profile/${userId}`} className={linkClass}>Profile</NavLink>
                <NavLink to="/notifcation" className={(state) => `relative ${linkClass(state)}`}>
                    Notifications
                    {count > 0 && (
                        <span className="absolute -top-1 -right-1 rounded-full bg-red-500 px-1.5 text-xs text-white">
                            {count}
                        </span>
                    )}
                </NavLink>
            </NavbarCollapse>
        </Navbar>
    );
}
