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
    <section id="about" className="relative overflow-hidden px-4 py-14 sm:py-20">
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
        <div className="mb-12 text-center animate-fade-in sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>About Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5">
            My <span className="gradient-primary bg-clip-text">Journey</span>
          </h2>

          <div className="w-24 sm:w-28 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:gap-10">
          {/* Main story */}
          <div className="space-y-6 sm:space-y-8">
            <div className="relative rounded-3xl border border-border/50 bg-card/50 p-5 shadow-soft backdrop-blur-sm transition-smooth hover:shadow-glow animate-slide-up sm:p-8 md:p-10">
              <div className="absolute -left-3 -top-3 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl shadow-glow gradient-primary sm:-left-4 sm:-top-4 sm:h-16 sm:w-16 md:h-20 md:w-20">
                <Quote className="text-white" size={26} />
              </div>

              <div className="space-y-5 pt-5 sm:space-y-6">
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
                  Hi, I'm <span className="text-primary font-semibold">Shreeram Machak</span>, a Computer Science and Engineering graduate with a specialization in Artificial Intelligence and Machine Learning. I develop intelligent systems, scalable web applications, and innovative software solutions that address real-world challenges.
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
                  With a strong foundation in AI/ML, full-stack development, and software engineering, I focus on building reliable, efficient, and user-friendly applications. My goal is to create technology that combines technical excellence with meaningful impact.
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
                  I am passionate about leveraging emerging technologies, solving complex problems, and continuously expanding my skills to deliver high-quality digital solutions.
                </p>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-border/70 bg-muted/60 p-3 text-center sm:rounded-3xl sm:p-4">
                      <div className="text-xl font-bold text-primary sm:text-3xl">{stat.value}</div>
                      <div className="mt-1 text-[10px] uppercase leading-tight tracking-[0.14em] text-muted-foreground sm:text-sm sm:tracking-[0.2em]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Button
                    size="lg"
                    className="w-full border-0 text-white shadow-glow transition-smooth hover:scale-105 sm:w-auto"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    View Projects
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-2 transition-smooth hover:bg-primary hover:text-white sm:w-auto"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Contact Me
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border/50 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-6 shadow-soft backdrop-blur-sm animate-slide-up sm:p-10">
              <div className="text-center relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-10 sm:h-12 gradient-secondary rounded-full flex items-center justify-center shadow-glow">
                  <Sparkles className="text-white animate-pulse" size={20} />
                </div>

                <blockquote className="pt-4 text-base font-light italic text-foreground sm:text-xl md:text-2xl">
                  "Every line of code and every frame I dream of tells a story."
                </blockquote>
              </div>
            </div>
          </div>

          {/* Traits panel */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-border/50 bg-card/50 p-5 shadow-soft backdrop-blur-sm transition-smooth hover:shadow-glow animate-slide-up sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">What I Bring</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                I combine analytical thinking with creative execution to build AI-powered applications, deploy production-ready systems, and help teams move faster.
              </p>
              <div className="grid gap-4">
                {traits.map((trait) => (
                  <div key={trait.title} className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-4 transition-smooth hover:border-primary/50 hover:bg-primary/5 sm:rounded-3xl sm:p-5">
                    <div className={`absolute inset-0 bg-gradient-to-br ${trait.gradient} opacity-0 group-hover:opacity-10 transition-smooth`}></div>
                    <div className="relative z-10 flex items-start gap-3 sm:gap-4">
                      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${trait.gradient} shadow-soft sm:h-12 sm:w-12`}>
                        <trait.icon className="text-white" size={20} />
                      </div>
                      <div className="min-w-0">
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
