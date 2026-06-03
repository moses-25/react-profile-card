function SkillsList() {

    const skills = [
        {
            id: 1,
            name: "React.js",
            level: "Advanced"
        },
        {
            id: 2,
            name: "Node.js",
            level: "Intermediate"
        },
        {
            id: 3,
            name: "HTML",
            level: "Advanced"
        },
        {
            id: 4,
            name: "CSS",
            level: "Advanced"
        }
    ];

    return (
        <div>
            <h2> Developer Skills</h2>

            {skills.map((skill) => (
                <p key={skill.id}>
                    {skill.name} - {skill.level}</p>
            ))}
        </div>
    );
}

export default SkillsList;