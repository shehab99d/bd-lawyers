import React from 'react';
import logo from '../../assets/logo-footer.png';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
    const navLinkClass = ({ isActive }) =>
        isActive ? "text-orange-500 font-bold" : "";

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
                        <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
                        <li><NavLink to="/booking" className={navLinkClass}>My-Bookings</NavLink></li>
                        <li><NavLink to="/blogs" className={navLinkClass}>Blogs</NavLink></li>
                        <li><NavLink to="/contact" className={navLinkClass}>Contact us</NavLink></li>
                    </ul>
                </div>

                <NavLink to="/" className="btn btn-ghost text-xl">
                    <div className='flex items-center'>
                        <img src={logo} alt="Logo" className="h-8 w-8" />
                        <h1 className='lg:text-3xl font-bold ml-4'>Law.BD</h1>
                    </div>
                </NavLink>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
                    <li><NavLink to="/booking" className={navLinkClass}>My-Bookings</NavLink></li>
                    <li><NavLink to="/blogs" className={navLinkClass}>Blogs</NavLink></li>
                    <li><NavLink to="/contact" className={navLinkClass}>Contact us</NavLink></li>
                </ul>
            </div>

            <div className="navbar-end">
                <NavLink to="/contact">
                    <button className="btn btn-success text-white rounded-full">Contact Now</button>
                </NavLink>
            </div>
        </div>
    );
};

export default NavBar;
