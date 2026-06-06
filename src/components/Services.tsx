import { Code2, Laptop, Brain, Bug, Palette, Sparkles, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description:
        "Building responsive websites using React.js, Node.js, and Express.js with modern frontend and backend basics",
      gradient: "from-primary to-secondary",
      features: ["Responsive Design", "Modern Tech Stack", "Performance Optimized"],
      badge: "Fast & Modern",
      link: "https://github.com/Shreeram-Machak",
    },
    {
      icon: Laptop,
      title: "Software Development",
      description:
        "Creating Java & Python applications with modular design and efficient problem-solving approaches",
      gradient: "from-secondary to-accent",
      features: ["Modular Architecture", "Clean Code", "Scalable Solutions"],
      badge: "Scalable",
      link: "https://github.com/Shreeram-Machak?tab=repositories&q=software",
    },
    {
      icon: Brain,
      title: "AI & ML Solutions",
      description:
        "Implementing simple ML models for academic research and exploring foundational AI concepts",
      gradient: "from-accent to-primary",
      features: ["ML Models", "NLP", "Data Analysis"],
      badge: "AI Ready",
      link: "https://github.com/Shreeram-Machak/AI-ML-Projects",
    },
    {
      icon: Bug,
      title: "Project Support",
      description:
        "Providing assistance in coding, testing, debugging, and comprehensive project documentation",
      gradient: "from-primary via-secondary to-accent",
      features: ["Code Review", "Testing", "Documentation"],
      badge: "Reliable",
      link: "https://www.linkedin.com/in/shreeram-machak-ab860b378",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Designing neat, user-friendly web interfaces with focus on modern aesthetics and usability",
      gradient: "from-secondary to-primary",
      features: ["User-Centric", "Modern Design", "Interactive"],
      badge: "Visual",
      link: "https://www.figma.com/design/O11BBV4TuC8qo00QPdt7yQ/13-08-25?m=auto&t=Yq7ByLjVx1F6OQaP-6",
    },
  ];

  return (
    <section id="services" className="relative overflow-hidden bg-gradient-to-br from-background via-muted/80 to-background px-4 py-14 sm:py-20">

      {/* Background glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 animate-color-pan opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 15%, rgba(59,130,246,0.14), transparent 18%), radial-gradient(circle at 80% 18%, rgba(251,191,36,0.12), transparent 20%), radial-gradient(circle at 50% 80%, rgba(168,85,247,0.08), transparent 18%)",
            backgroundSize: "220% 220%",
          }}
        />
        <div className="absolute top-20 -left-16 w-80 sm:w-96 h-80 sm:h-96 bg-primary/14 rounded-full blur-3xl animate-[float_7s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-20 -right-16 w-80 sm:w-96 h-80 sm:h-96 bg-accent/14 rounded-full blur-3xl animate-[float_9s_ease-in-out_infinite]"></div>
        <div className="absolute -left-10 top-1/2 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute inset-x-10 top-3 h-28 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_70%)]" />
        <div className="absolute left-10 bottom-32 w-24 h-24 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm 
                          rounded-full text-primary text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>What I Can Do</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            What <span className="gradient-primary bg-clip-text">I Offer</span>
          </h2>

          <div className="w-20 sm:w-24 h-1 mt-6 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>

          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive development services from web applications to AI solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl
                         p-4 sm:p-7 shadow-soft hover:shadow-glow hover:-translate-y-3 
                         transition-smooth animate-slide-up border border-border/50 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground shadow-sm backdrop-blur-sm sm:right-5 sm:top-5 sm:px-3 sm:text-[11px] sm:tracking-[0.2em]">
                {service.badge}
              </div>
              <div className="absolute top-0 left-0 w-20 h-20 bg-white/5 rounded-full blur-2xl opacity-40 animate-[float_6s_ease-in-out_infinite]" />

              {/* Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 
                              group-hover:opacity-5 transition-smooth`}></div>

              {/* Horizontal Layout (Icon LEFT, Text RIGHT) */}
              <div className="relative z-10 flex gap-3 pt-8 sm:gap-4 sm:pt-0">

                {/* ICON */}
                <div
                  className={`h-12 w-12 bg-gradient-to-br ${service.gradient} sm:h-16 sm:w-16
                              rounded-2xl flex items-center justify-center flex-shrink-0 
                              shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-smooth`}
                >
                  <service.icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                </div>

                {/* TEXT CONTENT */}
                <div className="min-w-0 flex-1">

                  <h3 className="mb-2 text-base font-bold transition-smooth group-hover:text-primary sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-muted/50 rounded-md text-xs font-medium text-foreground
                                   border border-border/50"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Explore Link */}
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary text-sm font-semibold 
                               transition-smooth hover:text-secondary hover:translate-x-0.5"
                  >
                    <span>Explore</span>
                    <ArrowRight size={16} className="transition-smooth" />
                  </a>
                </div>
              </div>

              {/* Decorative Glow */}
              <div
                className={`absolute -bottom-3 -right-3 w-20 sm:w-24 h-20 sm:h-24 
                            bg-gradient-to-br ${service.gradient} rounded-full blur-2xl opacity-20 
                            group-hover:opacity-30 transition`}
              ></div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
