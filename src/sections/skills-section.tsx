import Section from "../components/section";
import type { ReactNode } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPhp,
  SiLaravel,
  SiFlutter,
  SiNextdotjs,
  SiMysql,
  SiCisco,
  SiGit,
  SiGithub,
  SiFirebase,
} from "react-icons/si";
import { Cloud, Database } from "lucide-react";

type Skill = {
  name: string;
  icon: ReactNode;
  hover: string;
};

export default function SkillsSection() {
  const skills: Skill[] = [
    {
      name: "HTML",
      icon: <SiHtml5 className="text-orange-500" />,
      hover: "hover:bg-orange-500",
    },
    {
      name: "CSS",
      icon: <SiCss className="text-blue-500" />,
      hover: "hover:bg-blue-500",
    },
    {
      name: "JavaScript",
      icon: <SiJavascript className="text-yellow-400" />,
      hover: "hover:bg-yellow-400",
    },
    {
      name: "PHP",
      icon: <SiPhp className="text-indigo-500" />,
      hover: "hover:bg-indigo-500",
    },
    {
      name: "Laravel",
      icon: <SiLaravel className="text-red-500" />,
      hover: "hover:bg-red-500",
    },
    {
      name: "Flutter",
      icon: <SiFlutter className="text-sky-500" />,
      hover: "hover:bg-sky-500",
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs className="text-black" />,
      hover: "hover:bg-black",
    },
    {
      name: "MySQL",
      icon: <SiMysql className="text-blue-600" />,
      hover: "hover:bg-blue-600",
    },
    {
      name: "Firebase",
      icon: <SiFirebase className="text-yellow-500" />,
      hover: "hover:bg-yellow-500",
    },
    {
      name: "AWS Cloud",
      icon: <Cloud className="text-orange-500" size={16} />,
      hover: "hover:bg-orange-500",
    },
    {
      name: "Hadoop",
      icon: <Database className="text-yellow-600" size={16} />,
      hover: "hover:bg-yellow-600",
    },
    {
      name: "Cisco Networking",
      icon: <SiCisco className="text-blue-700" />,
      hover: "hover:bg-blue-700",
    },
    {
      name: "Git",
      icon: <SiGit className="text-orange-600" />,
      hover: "hover:bg-orange-600",
    },
    {
      name: "GitHub",
      icon: <SiGithub className="text-gray-900" />,
      hover: "hover:bg-gray-900",
    },
  ];

  return (
    <Section title="Skills">
      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className={`group flex items-center gap-2 px-5 py-2 rounded-full 
            border border-gray-300 text-sm text-gray-600 bg-white
            transition duration-300 cursor-default
            hover:-translate-y-1 hover:shadow-lg hover:text-white ${skill.hover}`}
          >
            {/* Icon */}
            <span className="text-lg transition duration-300 group-hover:scale-110">
              {skill.icon}
            </span>

            {/* Text */}
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
