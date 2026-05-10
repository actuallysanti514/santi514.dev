import BackgroundLayer from "@/components/BackgroundLayer";
import ProfileSection from "@/components/profile/ProfileSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import Footer from "@/components/Footer";

export default async function Home() {
    return (
        <>
            <BackgroundLayer />
            <ProfileSection />
            <ProjectsSection />
            <Footer />
        </>
    );
}
