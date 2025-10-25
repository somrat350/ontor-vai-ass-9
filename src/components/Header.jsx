import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext/AuthContext";
import logoImage from "../assets/logo.jpg";

const Header = () => {
  const { user, userLoading,logOut } = useContext(AuthContext);
  if (userLoading) return;

  const menuLinks = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/games">Games</NavLink>
      </li>
      <li>
        <NavLink to="/about">About</NavLink>
      </li>
      <li>
        <NavLink to="/profile">Profile</NavLink>
      </li>
    </>
  );

  const menuLinksAuth = (
    <>
      {user ? (
        <div className="flex items-center gap-3">
          <Link to="/profile">
            <img
              className="w-10 h-10 rounded-full"
              src={user.photoURL || "https://cdn-icons-png.flaticon.com/512/8791/8791434.png"}
              alt={user.displayName}
            />
          </Link>
          <button onClick={logOut} className="btn bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg">Logout</button>
        </div>
      ) : (
        <li>
          <NavLink to="/login">Login/Register</NavLink>
        </li>
      )}
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-2xl sticky top-0 border-b border-gray-400 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-base font-medium"
          >
            {menuLinks}
          </ul>
        </div>
        <Link to="/" className="">
          <img className="w-16 h-16" src={logoImage} alt="Gamer" />
        </Link>
      </div>
      <div className="navbar-end">
        <ul className="menu menu-horizontal px-1 mr-10 hidden md:flex text-base font-medium">
          {menuLinks}
        </ul>
        <ul className="menu menu-horizontal px-1 text-base text-primary font-medium">
          {menuLinksAuth}
        </ul>
      </div>
    </div>
  );
};

export default Header;
