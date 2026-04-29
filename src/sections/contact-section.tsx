import Section from "../components/section";
import { Mail, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <Section title="Contact">
      <div className="w-full flex flex-col gap-4">
        {/* Email */}
        <a
          href="mailto:satriowisnuap@gmail.com"
          className="group flex items-center gap-4 p-4 rounded-xl border border-gray-200 
          hover:shadow-md hover:-translate-y-1 transition duration-300 bg-white"
        >
          <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-indigo-100 transition">
            <Mail className="text-gray-600 group-hover:text-indigo-600" />
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-gray-700 font-medium group-hover:text-indigo-600">
              satriowisnuap@gmail.com
            </p>
          </div>
        </a>

        {/* Phone */}
        <a
          href="https://wa.me/6289520214500"
          target="_blank"
          className="group flex items-center gap-4 p-4 rounded-xl border border-gray-200 
          hover:shadow-md hover:-translate-y-1 transition duration-300 bg-white"
        >
          <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-green-100 transition">
            <Phone className="text-gray-600 group-hover:text-green-600" />
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone / WhatsApp</p>
            <p className="text-gray-700 font-medium group-hover:text-green-600">
              +62 895 2021 4500
            </p>
          </div>
        </a>
      </div>
    </Section>
  );
}
