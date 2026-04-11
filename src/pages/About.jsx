import AboutSection from "../components/AboutSection";
import ValuesSection from "./../components/ValuesSection";
import AuthorsSection from "./../components/AuthorsSection";
import ContactCTA from "./../components/ContactCTA";

export default function About() {
  return (
    <main className="pt-16">
      <AboutSection />
      <ValuesSection />
      <AuthorsSection />
      <ContactCTA />
    </main>
  );
}
