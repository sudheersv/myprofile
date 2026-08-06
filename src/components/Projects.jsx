export const Projects = () => {
    return (
        <section id="projects">
            <div className="container">
              <h2 className="section-title">Projects</h2>
              <div className="projects-grid">
                <article>
                  <h3>OTT SaaS Platform (Ventuno)</h3>
                  <p>Built and maintained a multi-tenant OTT backend with subscription plans, billing, partner onboarding, 
                    secure authentication, role-based access, and multiple payment gateway integrations.</p>
                </article>
                <article>
                  <h3>Legacy App Migration (Ventuno)</h3>
                  <p>Migrated older PHP codebase into a cleaner CodeIgniter 4 architecture.</p>
                </article>
                <article>
                  <h3>Kesav Medicals (Codegen studios)</h3>
                  <p>Developed an online medicine ordering system with backend APIs covering product listing, order management, and user workflows.</p>
                </article>
                <article>
                  <h3>Pandits Online (Codegen studios)</h3>
                  <p>Developed a platform for online religious services and community engagement.
                    Implemented backend for an Android app connecting users with pandits, including APIs for bookings, user management, and notifications.
                  </p>
                </article>
                <article>
                  <h3>EVE Diving (Freelance)</h3>
                  <p>Worked on an e-commerce platform for diving courses, trips, and products, integrating external EVE APIs and CMS for data management.</p>
                </article>
                <article>
                  <h3>Product Compare – Shopify App</h3>
                  <p>Built a Shopify app to compare products within stores, handling backend logic and UI components.</p>
                </article>
              </div>
            </div>
          </section>
    )
}