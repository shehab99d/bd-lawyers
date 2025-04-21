import React from 'react';
import assets from '../../assets/logo-footer.png';
import { Link, Links } from 'react-router-dom';


const NavBar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li>
                                <ul className="menu menu-horizontal px-1">

                                    <li><Link to="/">Home</Link></li>
                                    <Link to='/booking'>My-Bookings</Link>
                                    <li><Link to="/blogs">Blogs</Link></li>
                                    <li><Link to="/contact">Contact us</Link></li>

                                </ul>

                            </li>
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">
                        <div className='flex items-center'>
                            <img src={assets} alt="" />
                            <h1 className='lg:text-3xl font-bold ml-4'>Law.BD</h1>
                        </div>
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <Link to='/'><li><a>Home</a></li></Link>
                        <Link to='booking'><li><a>My-Bookings</a></li></Link>
                        <Link to='blogs'><li><a>Blogs</a></li></Link>
                        <Link to='ErrorPage'><li><a>Contact us</a></li></Link>
                    </ul>
                </div>
                <div className="navbar-end">
                    <Link to='blogs'><a className="btn btn-success text-white rounded-full">Contact Now</a></Link>
                </div>
            </div>
        </div>
    );
};

export default NavBar;