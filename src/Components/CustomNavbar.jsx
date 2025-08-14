import React, { useContext, useEffect, useState } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button,} from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { counterContext } from "../context/CounterContext";
import { authContext } from "../context/authContext";
import {Link} from "react-router-dom"
//make Alese name for navbar ===> as Navbar as HeroUiNavbar

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};
export default function CustomNavbar() {
  //dark-mood//
  const [theme, setTheme] = useState(null);
  
  useEffect(() => {
    if (localStorage.getItem("theme") == null) {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
        setTheme("dark");
      } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
        setTheme("light");
      }
    }
    if (localStorage.getItem("theme") != null) {
      if (localStorage.getItem("theme") == "dark") {
        document.documentElement.classList.add("dark");
        setTheme("dark");
      } else if (localStorage.getItem("theme") == "light") {
        setTheme("light");
      }
    }
  }, []);

  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
    if (theme == "dark") {
      setTheme("light");
      localStorage.setItem("theme", "light");
    } else if (theme == "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    }
  }
  //end-dark-mood//

  //show and hidden button in navbar
  // const isLoggedIn = localStorage.getItem("token") != null;
  const navigate =useNavigate()
  const {counter}=useContext(counterContext)
  const {isLoggedIn,setIsLoggedIn}=useContext(authContext)
  // console.log(counter);

   function logOut(){
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    navigate("/login");
   }
   
  return (
    // <div className='p-4 text-whitet'>
    <Navbar className=" text-slate-900 dark:text-slate-400">
      <NavbarBrand>
        <AcmeLogo />
        <Link to={"/"} className="font-bold text-inherit">Profile</Link>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isLoggedIn ? (
          <NavbarItem>
            <Button onPress={logOut} color="danger" href="register" variant="flat">
              Sign Out
            </Button>
          </NavbarItem>
        ) : (
          <>
            <NavbarItem className="flex">
              <Button color="default" variant="flat">
                Login
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button color="primary" variant="flat">
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}

        <div className="flex flex-col justify-center ml-3 w-fit">
          <input
            onChange={toggleTheme}
            type="checkbox"
            name="light-switch"
            id="light-switch"
            className="light-switch sr-only"
          />
          <label className="relative cursor-pointer p-2" htmlFor="light-switch">
            <svg className="hidden dark:block bg-gray-200 rounded-2xl" width="16" height="16" xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="fill-slate-800"
                d="M7 0h2v2H7zM12.88 1.637l1.414 1.415-1.415 1.413-1.413-1.414zM14 7h2v2h-2zM12.95 14.433l-1.414-1.413 1.413-1.415 1.415 1.414zM7 14h2v2H7zM2.98 14.364l-1.413-1.415 1.414-1.414 1.414 1.415zM0 7h2v2H0zM3.05 1.706 4.463 3.12 3.05 4.535 1.636 3.12z"
              />
              <path
                className="fill-slate-400"
                d="M8 4C5.8 4 4 5.8 4 8s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4Z"
              />
            </svg>
            <svg
              className="dark:hidden"  width="16"  height="16"  xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="fill-slate-800"  d="M6.2 1C3.2 1.8 1 4.6 1 7.9 1 11.8 4.2 15 8.1 15c3.3 0 6-2.2 6.9-5.2C9.7 11.2 4.8 6.3 6.2 1Z"
              />
              <path
                className="fill-slate-400"d="M12.5 5a.625.625 0 0 1-.625-.625 1.252 1.252 0 0 0-1.25-1.25.625.625 0 1 1 0-1.25 1.252 1.252 0 0 0 1.25-1.25.625.625 0 1 1 1.25 0c.001.69.56 1.249 1.25 1.25a.625.625 0 1 1 0 1.25c-.69.001-1.249.56-1.25 1.25A.625.625 0 0 1 12.5 5Z"
              />
            </svg>
            <span className="sr-only">Switch to light / dark version</span>
          </label>
        </div>
      </NavbarContent>
    </Navbar>
    // </div>
  );
}
