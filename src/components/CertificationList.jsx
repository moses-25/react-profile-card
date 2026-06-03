import {useState} from "react";
import "../styles/CertificationList.css"

function CertificationList() {

    const [showCertifications, setShowCertifications] = useState(true);
        const certifications = [
            {

          id: 1,
            name: "React Developer",
            level: "Meta",
        },
        {
            id: 2,
            name: "JavaScript Developer",
            level: "Intermediate",
        },
        {
            id: 3,
            name: "Node.js Fundamentals",
            level: "Advanced",
        }
          
    ];

    return (
        <div className="certifications-container">
            <h2 className="certifications-title">
                Certifications
            </h2>

            
            {showCertifications && 
            certifications.map((certification) => (
                <div
                    key={certification.id}
                    className="certification-item"
                >
                    <h3>{certification.name}</h3>
                    <p>Level: {certification.level}</p>
                </div>
            ))}

<button
className="toggle-button"
onClick={() =>
    setShowCertifications (!showCertifications)
}
>
{showCertifications
? "HideCertifications"
: "showCertifications"}
</button >
        </div>
    );
}

export default CertificationList;