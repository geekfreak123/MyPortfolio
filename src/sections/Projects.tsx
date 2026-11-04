import RankDekho from "@/assets/images/RankDekho.png";
import Fudrun from "@/assets/images/fudrun.png";
import FudrunVendor from "@/assets/images/fudrun-vendor.png";
import Teawale from "@/assets/images/teawale.png";
import nikeLandingPage from "@/assets/images/nike-landing-page-preview.png";
import XBoard from "@/assets/images/XBoard.png";
import { SectionHeader } from "@/components/SectionHeader";
import { Project, ProjectsTabs } from "@/components/TabSwitcher";

const portfolioProjects: Project[] = [
  {
    category: "web",
    company: "Zedex",
    title: "Rank Dekho",
    results: [
      {
        title:
          "Implemented the core logic for authentication, shopping cart and checkout",
      },
      {
        title:
          "Improved UI by adding responsive design elements for uniform experience across different devices",
      },
      {
        title:
          "Utilized REST APIs to dynamically load and render data served by the backend server",
      },
    ],
    liveLink: "https://rankdekho.com/",
    image: RankDekho,
  },
  {
    category: "web",
    company: "Self-made",
    title: "Nike Landing Page",
    results: [
      {
        title:
          "React was used to create a dynamic, component-based structure, ensuring scalability and ease of maintenance.",
      },
      {
        title:
          "Tailwind CSS provided a highly customizable and responsive design, allowing for rapid UI development while maintaining the brand's aesthetic.",
      },
      {
        title:
          "The project involved converting design mockups into functional components, ensuring pixel-perfect alignment with the original design",
      },
    ],
    liveLink: "https://nike-landing-page-ten-sigma.vercel.app/",
    githubLink: "https://github.com/geekfreak123/Nike_Landing_Page",
    image: nikeLandingPage,
  },
  {
    category: "web",
    company: "Crio.Do",
    title: "XBoard",
    results: [
      {
        title: "Utilized the Figma file to understand the design requirements",
      },
      {
        title: "Used Accordions and Image Carousel to improve UI",
      },
      {
        title: "Fetched news content from Flipboard's RSS feed using REST API",
      },
    ],
    liveLink: "https://xboard-rohan123.netlify.app/",
    githubLink:
      "https://github.com/geekfreak123/sonawanerohan502-ME_BUILDOUT_XBOARD",
    image: XBoard,
  },

  // Mobile Apps
  {
    category: "mobile",
    company: "Zedex",
    title: "Fudrun",
    results: [
      {
        title: "Project overview and description coming soon.",
      },
      {
        title: "Key features and technologies will be added soon.",
      },
      {
        title: "Google Play listing will be updated soon.",
      },
    ],
    liveLink:
      "https://play.google.com/store/apps/details?id=com.zedexinfo.teawaleCafe&hl=en_IN",
    image: Fudrun,
  },
  {
    category: "mobile",
    company: "Zedex",
    title: "Fudrun - Vendor",
    results: [
      {
        title: "Project overview and description coming soon.",
      },
      {
        title: "Key features and technologies will be added soon.",
      },
      {
        title: "Google Play listing will be updated soon.",
      },
    ],
    liveLink:
      "https://play.google.com/store/apps/details?id=com.fudrunVendor.app&hl=en_IN",
    image: FudrunVendor,
  },
  {
    category: "mobile",
    company: "Zedex",
    title: "Teawale",
    results: [
      {
        title: "Project overview and description coming soon.",
      },
      {
        title: "Key features and technologies will be added soon.",
      },
      {
        title: "Google Play listing will be updated soon.",
      },
    ],
    liveLink:
      "https://play.google.com/store/apps/details?id=com.zedexinfo.teawale&hl=en_IN",
    image: Teawale,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Real-world Projects"
          title="Featured Projects"
          description="See how I transform concepts into digital experiences."
        />
        <ProjectsTabs projects={portfolioProjects} />
      </div>
    </section>
  );
};
