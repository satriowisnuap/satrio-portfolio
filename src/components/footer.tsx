import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-32 w-full relative overflow-hidden border-t border-gray-200">
      {/* subtle glow background */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[400px] h-[200px] bg-gray-300 blur-3xl rounded-full"></div>
      </div>

      <div className="text-center py-10 px-4">
        {/* Name */}
        <p className="text-lg font-semibold text-gray-800">
          © {new Date().getFullYear()}{" "}
          <span className="bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent">
            Satrio Wisnu Adi Pratama
          </span>
        </p>

        {/* Role */}
        <p className="mt-2 text-sm text-gray-500">
          Informatics Engineering Student • Web Developer • Network Enthusiast
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-5 mt-5">
          <a
            href="https://github.com/satriowisnuap"
            target="_blank"
            className="p-2 rounded-full bg-gray-100 hover:bg-black hover:text-white transition duration-300 hover:scale-110"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/satrio-wisnu-adi-pratama-79776928a/"
            target="_blank"
            className="p-2 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition duration-300 hover:scale-110"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="mailto:satriowisnuap@gmail.com"
            className="p-2 rounded-full bg-gray-100 hover:bg-red-500 hover:text-white transition duration-300 hover:scale-110"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Tech stack */}
        <p className="mt-6 text-xs text-gray-400">
          Built with <span className="font-medium text-gray-600">React</span>,{" "}
          <span className="font-medium text-gray-600">Vite</span>, and{" "}
          <span className="font-medium text-gray-600">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
