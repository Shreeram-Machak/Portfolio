import { Brain, Wallet, ExternalLink, Calendar, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      icon: ExternalLink,
      title: "Smart Retail Inventory Management System (SRIMS)",
      description:
        "A full-stack inventory and billing platform for retail businesses featuring real-time stock tracking, Firebase authentication, invoice generation, and Twilio WhatsApp low-stock alerts.",
      period: "Jan 2026 – Jul 2026",
      status: "Major Project",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "Firebase Firestore",
        "Firebase Authentication",
        "Twilio WhatsApp API",
        "Git & GitHub",
      ],
      gradient: "from-primary to-accent",
      highlights: [
        "Real-time inventory tracking",
        "Product and category management",
        "Billing and invoice generation",
        "Firebase Authentication with role-based access",
        "Low-stock WhatsApp notifications using Twilio",
        "Responsive admin and user dashboards",
        "Cloud deployment support",
        "Reduced manual inventory management effort",
        "Enabled real-time stock monitoring",
        "Automated restocking alerts through WhatsApp",
        "Improved billing accuracy and operational efficiency for retail stores",
      ],
    },
    {
      icon: Brain,
      title: "InvisiMark: Seamless Facial Recognition for Attendance",
      description:
        "Real-time AI system automating attendance using deep-learning-based facial recognition.",
      period: "Feb 2025 – Dec 2025",
      status: "Major Project",
      technologies: ["Python", "Flask", "Node.js", "SQL", "OpenCV"],
      gradient: "from-primary to-secondary",
      highlights: [
        "Designed an end-to-end AI-driven attendance automation system using Python, Flask, Node.js, and SQL.",
        "Built a robust face-recognition pipeline using deep learning, embeddings, OpenCV, and feature extraction.",
        "Integrated the ML model with a scalable backend to ensure secure and tamper-proof attendance logging.",
        "Optimized recognition accuracy and processing speed for real-time performance across varied environments.",
      ],
    },
    {
      icon: Wallet,
      title: "Polyglot Code Converter using AI",
      description:
        "AI-powered system to convert code across multiple languages using large language models.",
      period: "Aug 2024 – Dec 2024",
      status: "AI Project",
      technologies: ["React.js", "Node.js", "Express.js", "OpenAI"],
      gradient: "from-secondary to-accent",
      highlights: [
        "Designed web app using React.js, Node.js, and Express.js.",
        "Enabled code generation from user questions with syntax mapping, logic preservation, and error detection.",
        "Integrated multi-language execution support to validate outputs and catch runtime issues using OpenAI.",
      ],
    },
  ];

  return (
    <section id="projects" className="relative py-16 px-4 bg-muted/30 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 animate-color-pan opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, rgba(59,130,246,0.14), transparent 18%), radial-gradient(circle at 80% 25%, rgba(251,191,36,0.12), transparent 20%), radial-gradient(circle at 50% 80%, rgba(168,85,247,0.08), transparent 18%)",
            backgroundSize: "200% 200%",
          }}
        />
        <div className="absolute top-1/4 left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-8 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
            <GitBranch className="w-4 h-4" />
            <span>My Work</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="gradient-primary bg-clip-text">Projects</span>
          </h2>

          <div className="w-24 h-1 mt-4 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        {/* Cards Grid */}
        <div className="space-y-8 max-w-5xl mx-auto">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card/60 backdrop-blur-xl rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-glow hover:-translate-y-2 transition-smooth relative overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Hover Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-smooth`}
              ></div>

              {/* ✔ TOP: ICON + TITLE SIDE BY SIDE */}
              <div className="flex items-start gap-4 mb-3">
                {/* ICON */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-smooth flex-shrink-0`}
                >
                  <project.icon size={32} className="text-white" />
                </div>

                {/* TITLE + STATUS + DATE */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-3 flex-wrap mt-1 text-xs sm:text-sm text-muted-foreground">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold text-xs">
                      {project.status}
                    </span>

                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {project.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {project.description}
              </p>

              {/* HIGHLIGHTS */}
              <div className="flex flex-wrap gap-2 mb-3">
                {project.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-2.5 py-1 bg-primary/5 border border-primary/20 rounded-full text-xs font-medium"
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>

              {/* TECHNOLOGIES */}
              <div className="flex flex-wrap gap-2 mb-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-muted/50 border border-border/50 rounded-md text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* BUTTON */}
              <Button variant="outline" className="group/btn mt-1 border-primary/30 hover:border-primary hover:bg-primary/5 hover:text-primary">
                View Details
                <ExternalLink size={16} className="ml-2 group-hover/btn:translate-x-1 transition-smooth" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
