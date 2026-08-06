import { use, useContext } from "react"
import { UserContext } from "./UserContext"

export const Header = () => {

    const  user  = useContext(UserContext);
    return (
      <header className="navbar">
        <div className="container nav-inner">
        <div className="logo">{ user?.fullName?.toUpperCase() ?? 'Profile' }</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        </div>
      </header>
    )
}