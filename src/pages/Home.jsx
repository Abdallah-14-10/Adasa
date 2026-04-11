import HeroSection from "../components/HeroSection";
import FeaturedBlogsSection from "./../components/FeaturedBlogsSection";
import CategoriesSection from "./../components/CategoriesSection";
import LatestBlogsSection from "./../components/LatestBlogsSection";
import NewsletterSection from "./../components/NewsletterSection";
import AboutSection from "./../components/AboutSection";

export default function Home() {
  return (
    <main className=" ">
      <HeroSection />
      <FeaturedBlogsSection />
      <CategoriesSection />
      <LatestBlogsSection />
      <NewsletterSection />
    </main>
  );
}
