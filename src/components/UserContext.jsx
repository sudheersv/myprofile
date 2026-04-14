import { createContext } from "react";

export const UserContext = createContext({
    user: {
        fullName: "",
        name: "",
        role: "Fullstack Developer",
        exp: "5+",
        email: "test@gmail.com",
        currentOrg: "Ventuno Technologies Pvt Ltd",
        currentOrgNick: "Ventuno",
    },
    setUser: () => { }
});