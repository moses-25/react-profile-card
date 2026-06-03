import CertificationList from "./components/CertificationList";
import ProfileCard from "./components/profileCard";
import SkillsList from "./components/SkillsList";

function App() {
    return (
        <>
            <div>
                <h1>First React application</h1>
                <ProfileCard
                    name="Moses.O"
                    role="Full stack Software Developer"
                />
                <SkillsList />
                <CertificationList/>
            </div>
        </>
    );
}

export default App;