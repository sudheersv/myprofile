import { createContext } from "react";
import resumePdf from "../assets/Venkata_Sudheer_Resume_fullstack_26.pdf";
import myPic from "../assets/mypic.JPG";

export const UserContext = createContext({
        fullName: "Sanivarapu Venkata Sudheer",
        name: "sudheer",
        role: "Fullstack Developer",
        exp: "6+",
        email: "sudheersv1994@gmail.com",
        currentOrg: "Ventuno Technologies Pvt Ltd",
        currentOrgNick: "Ventuno",
        address: "Kavali, India",
        gitUrl : "https://github.com/sudheersv",
        gitUrlTitle : "github.com/sudheersv",
        linkedinUrl : "https://www.linkedin.com/in/sudheer-sv-233750ba/",
        linkedinUrlTile : "linkedin.com/in/sudheer-sv-233750ba/",
        resumeUrl : resumePdf,
        resumeUrlTitle : "Download Resume",
        imageUrl : myPic,
    });