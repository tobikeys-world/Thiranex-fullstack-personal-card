const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Axios",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "SQL",
    "REST APIs",
    "JWT Authentication",
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Microsoft Excel",
    "Exploratory Data Analysis",
    "Data Visualization",
    "Git & GitHub",
];

function Skills() {
    return (
        <section className="skills" id="skills">
            <div className="section-container">
                <h2 className="section-title">Skills</h2>

                <p className="section-subtitle">
                    Technologies and tools I use for full-stack
                    web development, database management,
                    and data analysis.
                </p>

                <div className="skills-grid">
                    {skills.map((skill) => (
                        <div className="skill-card" key={skill}>
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;