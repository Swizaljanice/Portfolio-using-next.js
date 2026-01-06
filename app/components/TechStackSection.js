import {
  FaReact,
  FaJava,
  FaGitAlt,
  FaJsSquare,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
} from "react-icons/si";

const techStack = [
  {
    name: "React",
    icon: <FaReact className="text-sky-400" />,
    bar: "bg-sky-400",
    glow: "hover:shadow-sky-400/50",
  },
  {
    name: "Java",
    icon: <FaJava className="text-red-400" />,
    bar: "bg-red-400",
    glow: "hover:shadow-red-400/50",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot className="text-green-500" />,
    bar: "bg-green-500",
    glow: "hover:shadow-green-500/50",
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-400" />,
    bar: "bg-orange-400",
    glow: "hover:shadow-orange-400/50",
  },
  {
    name: "JavaScript",
    icon: <FaJsSquare className="text-yellow-400" />,
    bar: "bg-yellow-400",
    glow: "hover:shadow-yellow-400/50",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="text-green-400" />,
    bar: "bg-green-400",
    glow: "hover:shadow-green-400/50",
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql className="text-indigo-400" />,
    bar: "bg-indigo-400",
    glow: "hover:shadow-indigo-400/50",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-emerald-400" />,
    bar: "bg-emerald-400",
    glow: "hover:shadow-emerald-400/50",
  },
  {
    name: "MySQL",
    icon: <SiMysql className="text-cyan-400" />,
    bar: "bg-cyan-400",
    glow: "hover:shadow-cyan-400/50",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-gray-400" />,
    bar: "bg-gray-400",
    glow: "hover:shadow-gray-400/50",
  },
];


export default function TechStackSection() {
  return (
    <section
      id="tech"
      className="min-h-screen px-10 py-20 text-center"
    >
     
      <h2 className="text-4xl font-semibold text-pinkDark mb-3 animate-slideUp">
        Tech Stack
      </h2>

      <p className="text-lg mb-14 animate-slideUp delay-100">
        Technologies and tools I use to bring ideas to life
      </p>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
        {techStack.map((tech, index) => (
          <div
  key={tech.name}
  className={`
    bg-pinkLight
    rounded-2xl
    p-8
    shadow-md
    transition-all duration-300
    hover:-translate-y-3
    hover:shadow-2xl
    ${tech.glow}
    animate-slideUp
  `}
  style={{ animationDelay: `${index * 100}ms` }}
>

         
            <div className="text-5xl mb-6 flex justify-center">
              {tech.icon}
            </div>

            
            <h3 className="font-medium text-lg mb-6">
              {tech.name}
            </h3>

           
            <div className={`h-1 w-14 mx-auto rounded-full ${tech.bar}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
