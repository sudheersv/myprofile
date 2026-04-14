import { useState } from "react";
import { UserContext } from "./UserContext";

export const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState({
        fullName: "Sanivarapu Venkata Sudheer",
        name: "sudheer",
        role: "Fullstack Developer",
        exp: "5+",
        email: "sudheersv1994@gmail.com",
        currentOrg: "Ventuno Technologies Pvt Ltd",
        currentOrgNick: "Ventuno",
        address: "Kavali, India",
        gitUrl : "https://github.com/yourusername",
        gitUrlTitle : "github.com/yourusername",
        linkedinUrl : "https://www.linkedin.com/in/sudheer-sv-233750ba/",
        linkedinUrlTile : "linkedin.com/in/sudheer-sv-233750ba/",
        resumeUrl : "http://localhost:5174/src/assets/Venkata_Sudheer_Resume_26.docx",
        resumeUrlTitle : "Download Resume"
    });
    console.log("User in UserContextProvider:", user);
    return (
        <UserContext value={{ user, setUser }}>
            {children}
        </UserContext>
    );
}