import { MdShoppingCartCheckout } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";


const NavBar = () => {
    const location = useLocation();
    const isDetailsPage = location.pathname.startsWith("/product");

    const navBg = isDetailsPage ? "flex  w-full px-11 rounded-lg bg-white text-black" : "navbar px-11 rounded-lg bg-[#9538E2] text-white";
    const links = <>
        <li><NavLink className={"text-xl"} to='/'>Home</NavLink></li>
        <li><NavLink className={"text-xl"} to='/Statistics'>Statistics</NavLink></li>
        <li><NavLink className={"text-xl"} to='/Dashboard'>Dashboard</NavLink></li>
        
    </>
    return (
        <div className="mx-14 mt-8">
            {/* <div className="navbar px-11 rounded-lg bg-[#9538E2]"> */}
                <div className={`transition-colors duration-300 ${navBg}`}>
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16" />
                                </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content text-white rounded-box z-[1] mt-3 w-52 p-2 shadow">
                                {links}
                            </ul>
                        </div>
                        <a className="btn btn-ghost font-bold text-3xl">Gadget Heaven</a>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu  menu-horizontal px-1">
                            {links}
                        </ul>
                    </div>
                    <div className="navbar-end gap-4 ">
                        <div className="w-9 h-9 flex items-center justify-center bg-white rounded-full">
                            <MdShoppingCartCheckout size={18} className="text-gray-700" />
                        </div>
                        <div className="w-9 h-9 flex items-center justify-center bg-white rounded-full">
                            <FaRegHeart size={18} className="text-gray-700" />
                        </div>
                    </div>
                </div>

            </div>
            );
};

            export default NavBar;