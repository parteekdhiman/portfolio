import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "React Video Call Application",
      description:
        "A real-time video calling application that allows users to connect with each other, providing the ability to initiate video calls and control their audio and video settings. Features include peer-to-peer video calling, mute/unmute microphone, enable/disable camera, real-time messaging, and user presence detection.",
      tech: [
        "React",
        "Node.js",
        "Express",
        "WebRTC",
        "Socket.IO",
        "Ant Design",
        "Bootstrap",
      ],
      github: "https://super-scone-b8b7d1.netlify.app/",
      demo: "https://yourvideoshare.netlify.app/",
    },
    {
      title: "Newus Dharamshala Educational Platform",
      description:
        "A comprehensive educational platform offering IT courses, training programs, and career development services. Features include course listings, contact forms, chatbot assistance, and responsive design built with modern web technologies.",
      tech: ["React", "Vite", "Node.js", "Express", "TailwindCSS"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      title: "Job Portal Platform",
      description:
        "A full-stack job portal application with advanced search, filtering, job application management, and employer posting capabilities. Features include user authentication, real-time messaging, and responsive design.",
      tech: ["React", "Node.js", "MongoDB", "NestJS"],
      github: "https://github.com/parteekdhiman/Lumora.git",
      demo: "https://lumora-eight-blue.vercel.app/",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Real-time analytics dashboard with interactive charts and data visualization capabilities.",
      tech: ["Vue.js", "D3.js", "MongoDB", "Express"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group animate-scale-in relative overflow-hidden transform transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> */}
              <CardHeader>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button variant="cosmic" size="sm" className="flex-1" asChild>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    asChild
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
