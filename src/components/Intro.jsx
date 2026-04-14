import { use } from "react"
import { UserContext } from "./UserContext"

export const Intro = () => {
    const { user , setUser} = use(UserContext);

    // console.log("User in Intro:", user);
    return (
        <section className="hero">
            <div className="container hero-grid">
                <div>
                    <div className="tag">{ user.role.toUpperCase() }</div>
                    <h1>Hello, I'm <span>{ user.name }</span></h1>
                    <p>
                        I’m { user.role } with over { user.exp } years of experience building PHP-based backend systems, RESTful APIs, and OTT/SaaS platforms. I specialize in CodeIgniter and Laravel, with strong hands-on expertise in payment gateway integrations, subscription billing, and third-party API integrations for high-traffic, production-grade applications.
                    </p>

                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">Hire Me</a>
                        <a href="#projects" className="btn btn-secondary">View Projects</a>
                    </div>

                    <div className="quick-info">
                        <span>📍 { user.address }</span>
                        <span>💼 PHP / CodeIgniter / Laravel / React Js / MySQL</span>
                        <span>📧 { user.email }</span>
                    </div>
                </div>

                <div className="photo-card">
                    <img src="my-photo.jpg" alt="Profile photo of YOUR NAME" />
                    <div className="photo-meta">
                        <span>Role: { user.role }</span>
                        <span>Experience: { user.exp } Years</span>
                    </div>
                </div>
            </div>
        </section>
    )
}