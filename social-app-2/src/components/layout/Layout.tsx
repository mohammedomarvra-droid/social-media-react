import { NavbarCom } from './Navbar'
import { Footer } from 'flowbite-react'
import { Outlet} from 'react-router-dom'

export default function Layout() {
  return (
    <div>
        <NavbarCom></NavbarCom>
        <div className="container">
            <Outlet></Outlet>
        </div>
        <Footer></Footer>
    </div>
  )
}
