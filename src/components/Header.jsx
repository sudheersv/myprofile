import { use } from "react"
import { UserContext } from "./UserContext"

export const Header = () => {

    const { user } = use(UserContext);
    return (
        <header className="navbar">
          <div className="container nav-inner">
            <div className="logo">{ user.fullName.toUpperCase() }</div>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </header>
    )
}