import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import SkillsMarquee from "@/components/sections/SkillsMarquee";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { getProjects, getTestimonials } from "@/lib/queries";

export const revalidate = 60;

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([getProjects(), getTestimonials()]);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillsMarquee />
        <Services />
        <Projects projects={projects} />
        <Journey />
        <Testimonials items={testimonials} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
