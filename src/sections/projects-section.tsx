import Section from "../components/section";

export default function ProjectsSection() {
  const projects = [
    {
      title: "TAAT - Student Discipline Record System",
      description:
        "A web-based information system used to record and manage student disciplinary violations. Built using native PHP and Microsoft SQL Server as the database.",
      image: "/assets/proyek-1.png",
      link: "https://github.com/satriowisnuap/proyek-Tata-Tertib",
    },
    {
      title: "POS - Laravel",
      description:
        "This web application is built using Laravel framework with AdminLTE Bootstrap for the user interface and MySQL as the database, ensuring a structured, responsive, and efficient system.",
      image: "/assets/proyek-2.png",
      link: "https://github.com/satriowisnuap/POS-Laravel.git",
    },
    {
      title: "Compass - Student Achievement Recording System",
      description:
        "A web application designed to record and manage student achievements. Developed using the Laravel framework with MySQL as the database.",
      image: "/assets/proyek-3.png",
      link: "https://github.com/Sythaz/COMPASS",
    },
    {
      title: "Jawara Mobile - Housing Information System",
      description:
        "A mobile application for managing housing information. Built using Flutter for the mobile frontend and Laravel as the backend service.",
      image: "/assets/proyek-4.png",
      link: "https://github.com/syaifulmain/jawara_mobile",
    },
    {
      title: "Smart Dispenser App",
      description:
        "A modern web-based dashboard for monitoring and controlling a Smart Water Dispenser in real-time. Built with Next.js, this system provides live device status, water quality monitoring, usage analytics, and remote control features.",
      image: "/assets/proyek-5.png",
      link: "https://github.com/nurwahibzy/Smart-Dispenser-App.git",
    },
  ];

  return (
    <Section title="Projects">
      <div className="flex flex-wrap gap-6">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-72 border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-1 transition duration-300"
          >
            {/* Image container with fixed ratio */}
            <div className="aspect-video w-full overflow-hidden relative group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain"
              />

              {/* Overlay hover */}
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-sm font-semibold tracking-wide">
                  Click to view project →
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-base font-semibold">{project.title}</h3>

              <p className="text-gray-500 mt-2 text-sm">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
