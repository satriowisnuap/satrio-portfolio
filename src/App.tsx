import Footer from "./components/footer";
import LenisScroll from "./components/lenis";
import AboutSection from "./sections/about-section";
import ContactSection from "./sections/contact-section";
import EducationSection from "./sections/education-section";
import ExperienceSection from "./sections/experience-section";
import HeroSection from "./sections/hero-section";
import ProjectsSection from "./sections/projects-section";
import SkillsSection from "./sections/skills-section";
import { Helmet } from "react-helmet";

export default function App() {
  return (
    <>
      <Helmet>
        <title>
          Satrio Wisnu Adi Pratama | Informatics Engineering Student
        </title>

        <meta
          name="description"
          content="Portfolio of Satrio Wisnu Adi Pratama, an Informatics Engineering student passionate about software development, web technologies, and building meaningful digital experiences"
        />

        <meta
          name="keywords"
          content="Satrio Wisnu Adi Pratama, Web Developer, Informatics Engineering, Portfolio, Next.js Developer"
        />

        <meta name="author" content="Satrio Wisnu Adi Pratama" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Satrio Wisnu Adi Pratama | Portfolio"
        />
        <meta
          property="og:description"
          content="Explore the portfolio of Satrio Wisnu Adi Pratama, showcasing projects, skills, and passion in software development."
        />
        <meta
          property="og:url"
          content="https://satrio-wisnu-adi-pratama.vercel.app/"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Satrio Portfolio" />
        <meta property="og:image" content="/images/preview.jpeg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Satrio Wisnu Adi Pratama | Portfolio"
        />
        <meta
          name="twitter:description"
          content="Portfolio of an Informatics Engineering student passionate about building modern web applications."
        />
        <meta name="twitter:image" content="/images/preview.jpeg" />

        {/* Favicon */}
        <link rel="icon" href="/images/android-chrome-512x512.png" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Satrio Wisnu Adi Pratama",
            url: "https://satrio-wisnu-adi-pratama.vercel.app/",
            sameAs: [
              "https://github.com/satriowisnuap",
              "https://www.linkedin.com/in/satrio-wisnu-adi-pratama-79776928a/",
              "https://www.instagram.com/satrwisn/",
            ],
            jobTitle: "Web Developer",
            description:
              "Informatics Engineering student passionate about web development and networking.",
          })}
        </script>
      </Helmet>

      <main className="max-md:px-4">
        <LenisScroll />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
