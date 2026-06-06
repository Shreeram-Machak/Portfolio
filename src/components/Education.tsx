import { GraduationCap, Award, Calendar, TrendingUp } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B.E. in Computer Science & Engineering (AI & ML)",
      institution: "KLS Vishwanathrao Deshpande Institute of Technology, Haliyal",
      period: "2022 - 2026",
      score: "CGPA: 8.5",
      color: "primary",
      current: false,
      details:
        "Completed a specialized Computer Science and Engineering degree with a focus on Artificial Intelligence and Machine Learning, gaining strong foundations in data structures, cloud computing, and full-stack web development.",
      link: "https://klsvdit.edu.in/",
    },
    {
      degree: "PUC in PCMB",
      institution: "Govt PU College, Dandeli",
      period: "2019 - 2021",
      score: "75%",
      color: "secondary",
      details:
        "Completed pre-university studies in Physics, Chemistry, Mathematics, and Biology, building a strong analytical foundation for engineering and AI studies.",
      link: "https://stackschools.com/schools/29340427403/govt-p-u-college-old-dandeli",
    },
    {
      degree: "Secondary Education",
      institution: "Govt High School, Chibbalageri, Haliyal",
      period: "2015 - 2019",
      score: "91%",
      color: "accent",
      details:
        "Achieved strong academic performance in high school with a focus on STEM subjects, laying the foundation for a career in technology and engineering.",
    },
  ];

  const colorMap: Record<string, string> = {
    primary: "from-primary to-primary bg-primary text-primary bg-primary/10",
    secondary: "from-secondary to-secondary bg-secondary text-secondary bg-secondary/10",
    accent: "from-accent to-accent bg-accent text-accent bg-accent/10",
  };

  const badgeClassMap: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/10 text-accent",
  };

  const glowClassMap: Record<string, string> = {
    primary: "bg-primary/10 group-hover:bg-primary/20",
    secondary: "bg-secondary/10 group-hover:bg-secondary/20",
    accent: "bg-accent/10 group-hover:bg-accent/20",
  };

  return (
    <section id="education" className="relative overflow-hidden bg-muted/30 px-4 py-14 sm:py-20">

      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-16 left-5 w-40 sm:w-64 md:w-72 h-40 sm:h-64 md:h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-16 right-5 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-12 text-center animate-fade-in sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-4">
            <GraduationCap className="w-4 h-4" />
            <span>Educational Background</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Academic <span className="gradient-primary bg-clip-text">Journey</span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        {/* Timeline container */}
        <div className="relative mx-auto max-w-4xl">

          {/* Timeline line */}
          <div className="absolute bottom-0 left-3 top-0 w-1 rounded-full bg-gradient-to-b from-primary via-secondary to-accent shadow-glow sm:left-1/2"></div>

          {education.map((edu, index) => (
            <div
              key={index}
              className="relative mb-10 last:mb-0 animate-slide-up sm:mb-16"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <a
                href={edu.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  block group bg-card/50 backdrop-blur-sm rounded-3xl
                  p-6 sm:p-8 shadow-soft transition-smooth border border-border/50
                  hover:shadow-glow hover:-translate-y-1 cursor-pointer

                  /* MOBILE (cards full width) */
                  ml-8 max-w-[calc(100%-2rem)] p-4

                  /* DESKTOP (zigzag) */
                  sm:ml-0 sm:max-w-[calc(50%-2rem)] sm:p-8
                  ${index % 2 === 0 ? "sm:mr-auto sm:text-right" : "sm:ml-auto"}
                `}
              >
                {/* Timeline dot */}
                <div
                  className={`
                    absolute -left-8 top-8 h-5 w-5 rounded-full sm:left-1/2 sm:top-10 sm:h-6 sm:w-6
                    bg-gradient-to-br ${colorMap[edu.color]}
                    transform -translate-x-1/2 ring-4 ring-background shadow-glow
                    group-hover:scale-125 transition-smooth
                  `}
                >
                  <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
                </div>

                {/* Content */}
                <div className={`flex flex-col items-start gap-4 sm:flex-row sm:gap-6 ${index % 2 === 0 ? "sm:flex-row-reverse" : ""}`}>
                  
                  {/* Icon */}
                  <div
                    className={`
                      relative flex h-12 w-12 items-center justify-center rounded-2xl sm:h-16 sm:w-16
                      shadow-soft group-hover:scale-110 group-hover:rotate-3 transition-smooth
                      bg-gradient-to-br ${colorMap[edu.color]}
                    `}
                  >
                    <GraduationCap className="text-white" size={28} />
                    <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                  </div>

                  {/* Text */}
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${badgeClassMap[edu.color]}`}>
                      {edu.current ? "Current Degree" : "Completed"}
                    </div>

                    <h3 className="text-base font-bold transition-smooth group-hover:text-primary sm:text-xl">
                      {edu.degree}
                    </h3>

                    <p className="text-sm font-medium text-muted-foreground sm:text-base">{edu.institution}</p>

                    <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                      {edu.details}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Calendar size={16} className="text-primary" />
                        {edu.period}
                      </span>

                      <span className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                        <Award size={16} className="text-primary" />
                        <span className="font-bold text-foreground">{edu.score}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Glow decoration */}
                <div
                  className={`
                    absolute -bottom-2 
                    ${index % 2 === 0 ? "sm:-left-2" : "sm:-right-2"}
                    -right-2 w-14 sm:w-20 h-14 sm:h-20 
                    ${glowClassMap[edu.color]} rounded-full blur-xl 
                    transition-smooth
                  `}
                ></div>

              </a>
            </div>
          ))}

        </div>

        {/* Academic Excellence */}
        <div className="mt-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 
                        rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-sm border border-border/50 
                        shadow-soft animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="text-primary" size={24} />
            <h3 className="text-xl sm:text-2xl font-bold">Academic Excellence</h3>
          </div>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Consistent academic performance throughout my educational journey, with a 
            Computer Science and Engineering background focused on AI and Machine Learning technologies.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Education;
