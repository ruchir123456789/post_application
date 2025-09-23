import React, { useContext } from 'react'
import "./Navbar.scss"
import { FaHome } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";
import { LuSquareMenu } from "react-icons/lu";
import { Link } from "react-router-dom"
import { FaSearch } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { MdOutlineEmail } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";
import { DarkModeContext } from '../context/darkModeContext';
import { TbBrandPlanetscale } from "react-icons/tb";




const Navbar = () => {

    const { toggle, darkMode } = useContext(DarkModeContext);
    return (
        <div className='Navbar'>
            <div className="left">
                <Link to="/" style={{ textDecoration: "none" }}> <span>Social Post</span></Link>
                <FaHome />
                {darkMode ? <TbBrandPlanetscale onClick={toggle} /> : <FaRegMoon onClick={toggle} />}
                <LuSquareMenu />

                <div className="serch">
                    <FaSearch st />
                    <input type="text" placeholder='    Search...' />
                </div>
            </div>
            <div className="right">
                <CgProfile />
                <MdOutlineEmail />
                <IoIosNotifications />
                <div className="user">
                    <img src="https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg" alt="" />
                    <span>John Doe</span>
                </div>
            </div>
        </div>
    )
}

export default Navbar