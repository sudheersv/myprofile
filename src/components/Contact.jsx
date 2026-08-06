import { use, useContext } from "react"
import { UserContext } from "./UserContext"

export const Contact = () => {
    const user = useContext(UserContext);
    return (
        <section id="contact">
            <div className="container">
                <h2 className="section-title">Contact</h2>
                <div className="contact-card">
                    <p>Email: <a href={`mailto:${user.email}`}>{user.email}</a></p>
                    <p>GitHub: <a href={user.gitUrl} target="_blank" rel="noopener noreferrer">{user.gitUrlTitle}</a></p>
                    <p>LinkedIn: <a href={user.linkedinUrl} target="_blank" rel="noopener noreferrer">{user.linkedinUrlTile}</a></p>
                    <p>Resume: <a href={user.resumeUrl} target="_blank" rel="noopener noreferrer">{user.resumeUrlTitle}</a></p>

                </div>
            </div>
        </section>
    )
}