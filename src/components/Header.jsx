import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { selectTheme } from "../utils/appSlice";
const Header = () => {
  const [addBorderHome, setAddBorderHome] = useState(true);
  const [addBorderAbout, setAddBorderAbout] = useState(null);
  const [addBorderContact, setAddBorderContact] = useState(null);
  const [theme,setTheme]=useState(localStorage.getItem("theme")||"theme1")
  const dispatch = useDispatch();
  const changeTheme = (e) =>{
    const newtheme=e.target.value;
    setTheme(newtheme)
    localStorage.setItem("theme",newtheme)
    dispatch(selectTheme(newtheme))
  }

  useEffect(()=>{
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme && storedTheme !== theme) {
      setTheme(storedTheme);
      dispatch(selectTheme(storedTheme));
    }
  },[dispatch,theme])

  return (
    <div className=" md:flex justify-between">
      <div className=" flex">
        <img
          src="https://i.ytimg.com/vi/Nvphdmi-6qc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDubTv7FvLA1ClxX0F6A5nUxc5vDg"
          alt="themeswitcher"
          className="w-40 p-2 m-2"
        />
        <h1 className="text-3xl mx-5  p-5">Theme Switcher</h1>
      </div>
      <div className="mx-5 p-5 flex">
        <ul className="flex">
          <Link to="/">
            <li
              className={`m-2 p-2 ${addBorderHome===true?"border bottom-32 border-black  bg-blue-400":"border-none"}`}
              onClick={(e) => {
                setAddBorderHome(true);
                setAddBorderAbout(null);
                setAddBorderContact(null);
              }}
            >
              Home
            </li>
          </Link>
          <Link to="/about">
            <li
              className={`m-2 p-2 ${addBorderAbout===true?"border bottom-32 border-black bg-blue-400":"border-none"}`}
              onClick={(e) => {
                setAddBorderHome(null);
                setAddBorderAbout(true);
                setAddBorderContact(null);
              }}
            >About</li>
          </Link>
          <Link to="/contact">
           <li
              className={`m-2 p-2 ${addBorderContact===true?"border bottom-32 border-black  bg-blue-400":"border-none"}`}
              onClick={(e) => {
                setAddBorderHome(null);
                setAddBorderAbout(null);
                setAddBorderContact(true);
              }}
            >Contact</li>
          </Link>
        </ul>
        <select
          className="w-20 h-14 bg-blue-400"
          name="themeSwitcher"
          id="themeSwithcer"
          onChange={changeTheme}
          value={theme}
        >
          <option value="theme1">Theme 1</option>
          <option value="theme2">Theme 2</option>
          <option value="theme3">Theme 3</option>
        </select>
      </div>
    </div>
  );
};

export default Header;
