import { Code2, Lightbulb, Target, Heart, Quote, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  const traits = [
    {
      icon: Target,
      title: "Determined",
      description: "Committed to achieving goals with persistence and focus",
      gradient: "from-primary to-secondary"
    },
    {
      icon: Lightbulb,
      title: "Curious",
      description: "Always eager to learn and explore new technologies",
      gradient: "from-secondary to-accent"
    },
    {
      icon: Code2,
      title: "Problem Solver",
      description: "Turning complex challenges into clean, reliable solutions",
      gradient: "from-accent to-primary"
    },
    {
      icon: Heart,
      title: "Creative",
      description: "Building intelligent experiences with thoughtful design",
      gradient: "from-primary via-secondary to-accent"
    }
  ];

  const stats = [
    { value: "8.5", label: "CGPA" },
    { value: "640+", label: "Internship Hours" },
    { value: "3+", label: "Major Projects" },
    { value: "AI & ML", label: "Focus Area" },
  ];

  return (
    <section id="about" className="relative py-16 sm:py-20 px-4 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 animate-color-pan"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(59,130,246,0.14), transparent 22%), radial-gradient(circle at 85% 30%, rgba(249,115,22,0.12), transparent 24%), radial-gradient(circle at 50% 70%, rgba(168,85,247,0.08), transparent 20%)",
            backgroundSize: "220% 220%",
          }}
        />
        <div className="absolute top-1/3 -left-10 sm:-left-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 -right-10 sm:-right-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-secondary/10 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute top-12 right-1/4 w-44 h-44 bg-accent/15 rounded-full blur-3xl animate-[float_11s_ease-in-out_infinite]"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>About Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5">
            My <span className="gradient-primary bg-clip-text">Journey</span>
          </h2>

          <div className="w-24 sm:w-28 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-start">
          {/* Main story */}
          <div className="space-y-8">
            <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10 shadow-soft border border-border/50 hover:shadow-glow transition-smooth animate-slide-up">
              <div className="absolute -top-4 -left-4 w-14 sm:w-16 md:w-20 h-14 sm:h-16 md:h-20 gradient-primary rounded-2xl flex items-center justify-center rotate-12 shadow-glow">
                <Quote className="text-white" size={26} />
              </div>

              <div className="space-y-6 pt-4">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Hi, I'm <span className="text-primary font-semibold">Shreeram Machak</span>, a final-year Computer Science and Engineering student specializing in AI & ML. I build intelligent systems, scalable web apps, and polished user experiences that solve real problems.
                </p>

                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  I bring strong fundamentals in algorithms, machine learning, and full-stack development. My focus is on delivering robust, maintainable solutions powered by AI, with clean code and thoughtful design.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl border border-border/70 bg-muted/60 p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-[0.2em] mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="text-white border-0 shadow-glow hover:scale-105 transition-smooth"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    View Projects
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 hover:bg-primary hover:text-white transition-smooth"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Contact Me
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 sm:p-10 backdrop-blur-sm border border-border/50 shadow-soft animate-slide-up">
              <div className="text-center relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-10 sm:h-12 gradient-secondary rounded-full flex items-center justify-center shadow-glow">
                  <Sparkles className="text-white animate-pulse" size={20} />
                </div>

                <blockquote className="text-lg sm:text-xl md:text-2xl font-light italic text-foreground pt-4">
                  "Every line of code and every frame I dream of tells a story."
                </blockquote>
              </div>
            </div>
          </div>

          {/* Traits panel */}
          <div className="space-y-6">
            <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-soft border border-border/50 animate-slide-up hover:shadow-glow transition-smooth">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">What I Bring</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                I combine analytical thinking with creative execution to build AI-powered applications, deploy production-ready systems, and help teams move faster.
              </p>
              <div className="grid gap-4">
                {traits.map((trait) => (
                  <div key={trait.title} className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-5 transition-smooth hover:border-primary/50 hover:bg-primary/5">
                    <div className={`absolute inset-0 bg-gradient-to-br ${trait.gradient} opacity-0 group-hover:opacity-10 transition-smooth`}></div>
                    <div className="relative z-10 flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${trait.gradient} flex items-center justify-center shadow-soft`}>
                        <trait.icon className="text-white" size={20} />
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-semibold">{trait.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mt-1">{trait.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
