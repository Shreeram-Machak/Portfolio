import { useRef, useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Code2, Sparkles, Award, Mail } from "lucide-react";
import profilePicture from "@/assets/profile-picture.jpeg";
import resumePDF from "@/assets/Shreeram_Machak.pdf";

const TILT_MAX = 11;

const Hero = () => {
  const avatarRef = useRef<HTMLDivElement>(null);
  const rippleIdRef = useRef(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const updatePointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = avatarRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      setPointer({
        x: Math.max(0, Math.min(1, nx)),
        y: Math.max(0, Math.min(1, ny)),
      });
      if (!reducedMotion) {
        const px = nx - 0.5;
        const py = ny - 0.5;
        setTilt({ x: py * -TILT_MAX * 2, y: px * TILT_MAX * 2 });
      }
    },
    [reducedMotion]
  );

  const onAvatarMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => updatePointer(e.clientX, e.clientY),
    [updatePointer]
  );

  const onAvatarLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 0.5, y: 0.5 });
  }, []);

  const onAvatarTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY);
    },
    [updatePointer]
  );

  const onAvatarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion) return;
      const el = avatarRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const id = ++rippleIdRef.current;
      setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      window.setTimeout(() => {
        setRipples((r) => r.filter((item) => item.id !== id));
      }, 700);
    },
    [reducedMotion]
  );

  const px = (pointer.x - 0.5) * 2;
  const py = (pointer.y - 0.5) * 2;

  const stats = [
    { value: "8.5", label: "CGPA", icon: Award },
    { value: "640+", label: "Hours Internship", icon: Code2 },
    { value: "3+", label: "Projects", icon: Sparkles },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:px-8"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 animate-color-pan opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 10%, rgba(59,130,246,0.16), transparent 18%), radial-gradient(circle at 90% 20%, rgba(249,115,22,0.14), transparent 22%), radial-gradient(circle at 50% 80%, rgba(168,85,247,0.08), transparent 18%)",
            backgroundSize: "200% 200%",
          }}
        />
        <div className="absolute top-12 left-8 w-44 sm:w-64 md:w-72 h-44 sm:h-64 md:h-72 bg-primary/15 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-12 right-8 w-52 sm:w-72 md:w-96 h-52 sm:h-72 md:h-96 bg-secondary/15 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"
          style={{ animationDelay: "1.2s" }}
        ></div>
        <div
          className="absolute right-1/4 top-1/3 w-28 sm:w-36 md:w-44 h-28 sm:h-36 md:h-44 bg-accent/15 rounded-full blur-3xl animate-[float_9s_ease-in-out_infinite]"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="relative order-1 animate-fade-in space-y-5 text-center lg:order-none lg:space-y-6 lg:text-left">
            <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 blur-3xl opacity-90" />
            <div className="absolute top-0 right-0 hidden sm:block w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 hidden sm:block w-28 h-28 bg-accent/20 rounded-full blur-3xl" />

            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-primary/15 to-secondary/15 px-3 py-2 text-xs font-medium text-primary backdrop-blur-sm sm:px-4 sm:text-sm">
              <Sparkles className="h-4 w-4 flex-shrink-0" />
              <span>Available for Opportunities</span>
            </div>

            <div>
              <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
                Hi, I'm{" "}
                <span className="gradient-primary bg-clip-text inline-block hover:scale-105 transition-smooth cursor-default">
                  Shreeram Machak
                </span>
              </h1>

              <div className="flex flex-col justify-center lg:justify-start gap-3 mb-6">
                <div className="h-px w-12 bg-border"></div>
                <p className="text-base font-semibold text-foreground sm:text-xl md:text-2xl">
                  Full Stack Developer | AI & ML Enthusiast
                </p>
                <p className="max-w-2xl text-sm sm:text-base text-muted-foreground">
                  Building scalable web applications with React, Node.js, Firebase & AI-powered solutions.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-xs sm:text-sm">
              <span className="px-4 py-2 bg-card rounded-full border border-border shadow-soft">
                🤖 AI & ML Enthusiast
              </span>
              <span className="px-4 py-2 bg-card rounded-full border border-border shadow-soft">
                💻 Full Stack Developer
              </span>
              <span className="px-4 py-2 bg-card rounded-full border border-border shadow-soft">
                🎨 Creative Problem Solver
              </span>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Final-year Computer Science and Engineering student specializing in AI & ML,
              dedicated to creating innovative solutions and continuously learning.
              Blending technology with creativity to build meaningful projects.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-2 pt-2 sm:gap-4 sm:pt-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border/50 bg-card/50 p-3 text-center shadow-soft backdrop-blur-sm transition-smooth hover:-translate-y-1 hover:border-primary/50 sm:p-4"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon className="text-primary mb-2 mx-auto" size={20} />
                  <div className="bg-clip-text text-lg font-bold sm:text-2xl">{stat.value}</div>
                  <div className="text-[10px] leading-tight text-muted-foreground sm:text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4 sm:pt-4 lg:justify-start">
              <Button
                size="lg"
                className="w-full border-0 text-white shadow-glow transition-smooth hover:scale-105 sm:w-auto group"
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore My Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-smooth" size={20} />
              </Button>

              <a href={resumePDF} download className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 transition-smooth hover:bg-primary hover:text-white sm:w-auto group"
                >
                  <Download className="mr-2 group-hover:scale-110 transition-smooth" size={20} />
                  Download CV
                </Button>
              </a>
            </div>

            {/* Quick Contact */}
            <div className="flex flex-col items-center justify-center gap-2 pt-2 sm:flex-row sm:gap-3 lg:justify-start">
              <span className="text-xs text-muted-foreground sm:text-sm">Quick contact:</span>
              <a
                href="mailto:shrirammachak77@gmail.com"
                className="flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2 transition-smooth hover:border-primary group"
              >
                <Mail size={16} className="text-primary" />
                <span className="break-all text-xs transition-smooth group-hover:text-primary sm:text-sm">
                  shrirammachak77@gmail.com
                </span>
              </a>
            </div>
          </div>

          {/* Right — circular profile: tilt, spotlight, parallax rings, ripples, magnetic badges */}
          <div className="relative order-2 mt-2 flex w-full justify-center animate-slide-up lg:order-none lg:mt-0 lg:animate-float">
            <div
              ref={avatarRef}
              role="group"
              aria-label="Profile portrait — move the pointer to tilt; click for a ripple"
              onMouseMove={onAvatarMove}
              onMouseLeave={onAvatarLeave}
              onClick={onAvatarClick}
              onTouchMove={onAvatarTouchMove}
              onTouchEnd={onAvatarLeave}
              className="group/profile relative z-10 aspect-square w-56 max-w-[78vw] cursor-pointer select-none [perspective:1100px] sm:w-72 md:w-80"
            >
              <div
                className="absolute -inset-12 -z-20 rounded-full bg-gradient-to-br from-primary/40 via-secondary/25 to-accent/35 blur-3xl transition-all duration-500 ease-out will-change-transform group-hover/profile:scale-110 group-hover/profile:opacity-100 animate-profile-aura"
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate(${px * 16}px, ${py * 16}px) scale(1)` }
                }
              />
              <div
                className="absolute -inset-6 -z-10 rounded-full bg-primary/10 blur-xl transition-transform duration-500 will-change-transform group-hover/profile:scale-105"
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate(${px * -12}px, ${py * -12}px)` }
                }
              />

              <div
                className="relative h-full w-full transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d]"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                {!reducedMotion && (
                  <div
                    className="pointer-events-none absolute inset-0 z-[4] rounded-full opacity-0 transition-opacity duration-300 group-hover/profile:opacity-100"
                    style={{
                      background: `radial-gradient(ellipse 60% 60% at ${pointer.x * 100}% ${pointer.y * 100}%, hsl(var(--primary) / 0.38), transparent 65%), radial-gradient(ellipse 35% 35% at ${(1 - pointer.x) * 100}% ${(1 - pointer.y) * 100}%, hsl(var(--secondary) / 0.22), transparent 55%)`,
                    }}
                  />
                )}

                {ripples.map((r) => (
                  <span
                    key={r.id}
                    className="pointer-events-none absolute z-40 h-24 w-24 animate-ripple-expand rounded-full border-2 border-primary/50 bg-primary/10 shadow-[0_0_20px_hsl(var(--primary)/0.35)]"
                    style={{ left: r.x, top: r.y }}
                  />
                ))}

                <div className="pointer-events-none absolute -inset-1 rounded-full border border-primary/20 shadow-glow transition-all duration-500 group-hover/profile:border-primary/40 group-hover/profile:shadow-[0_0_40px_hsl(var(--primary)/0.35)]" />

                <div
                  className="pointer-events-none absolute -inset-4 z-[1] transition-transform duration-200 ease-out will-change-transform"
                  style={
                    reducedMotion
                      ? undefined
                      : { transform: `translate(${px * -14}px, ${py * -14}px)` }
                  }
                >
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/35 opacity-80 transition-[border-color] duration-700 ease-out animate-spin-slow-reverse group-hover/profile:border-secondary/55 group-hover/profile:opacity-100" />
                </div>

                <div
                  className="pointer-events-none absolute -inset-7 rounded-full border border-white/5 transition-transform duration-200 ease-out will-change-transform dark:border-white/10"
                  style={
                    reducedMotion ? undefined : { transform: `translate(${px * 10}px, ${py * 10}px)` }
                  }
                />

                <div className="relative h-full w-full overflow-hidden rounded-full p-[3px] shadow-glow transition-shadow duration-500 group-hover/profile:shadow-[0_0_50px_hsl(var(--secondary)/0.25)]">
                  <div
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-full transition-transform duration-200 ease-out will-change-transform"
                    style={
                      reducedMotion ? undefined : { transform: `translate(${px * 5}px, ${py * 5}px)` }
                    }
                  >
                    <div className="profile-portrait-ring absolute left-1/2 top-1/2 h-[200%] w-[200%] -translate-x-1/2 -translate-y-1/2 rounded-full animate-spin-slow opacity-95 transition-[animation-duration] duration-300 group-hover/profile:[animation-duration:3.5s]" />
                  </div>
                  <div className="relative z-10 m-[3px] flex h-[calc(100%-6px)] w-[calc(100%-6px)] items-center justify-center overflow-hidden rounded-full bg-background/95 p-0.5 shadow-[inset_0_0_0_1px_hsl(var(--border)/0.45)] backdrop-blur-[2px] dark:bg-background/90">
                    <img
                      src={profilePicture}
                      alt="Shreeram Machak - Portfolio"
                      className="h-full w-full rounded-full object-cover shadow-[inset_0_0_40px_-14px_hsl(var(--primary)/0.2)] ring-2 ring-white/15 transition-smooth duration-500 group-hover/profile:scale-[1.06] group-hover/profile:ring-primary/35 active:scale-[0.98]"
                    />
                  </div>
                </div>

                <div
                  className="pointer-events-none absolute right-[6%] top-[14%] z-30 transition-transform duration-200 ease-out will-change-transform"
                  style={
                    reducedMotion ? undefined : { transform: `translate(${px * 18}px, ${py * 18}px)` }
                  }
                  aria-hidden
                >
                  <div className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_14px_hsl(var(--secondary))] transition-transform duration-200 group-hover/profile:scale-150" />
                </div>
                <div
                  className={`pointer-events-none absolute left-[10%] top-1/2 z-30 transition-transform duration-200 ease-out will-change-transform ${reducedMotion ? "-translate-y-1/2" : ""}`}
                  style={
                    reducedMotion
                      ? undefined
                      : { transform: `translate(${px * -16}px, ${py * 16}px) translateY(-50%)` }
                  }
                  aria-hidden
                >
                  <div
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))] transition-transform duration-200 group-hover/profile:scale-150"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
                <div
                  className="pointer-events-none absolute bottom-[16%] right-[12%] z-30 transition-transform duration-200 ease-out will-change-transform"
                  style={
                    reducedMotion ? undefined : { transform: `translate(${px * 12}px, ${py * -12}px)` }
                  }
                  aria-hidden
                >
                  <div
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))] transition-transform duration-200 group-hover/profile:scale-150"
                    style={{ animationDelay: "0.8s" }}
                  />
                </div>
              </div>

              {/* Floating Badges — inner parallax so animate-float keeps working */}
              <div className="absolute -top-4 left-0 z-20 animate-float sm:-left-6">
                <div
                  className="transition-transform duration-200 ease-out will-change-transform"
                  style={
                    reducedMotion
                      ? undefined
                      : { transform: `translate(${px * -10}px, ${py * -8}px)` }
                  }
                >
                  <div
                    className="bg-card backdrop-blur-lg rounded-2xl p-3 sm:p-4 shadow-glow border border-primary/20"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    role="presentation"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-primary rounded-xl flex items-center justify-center">
                        <Code2 className="text-white" size={22} />
                      </div>
                      <div>
                        <div className="text-sm sm:text-lg font-bold">AI & ML</div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground">Specialist</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 right-0 z-20 animate-float sm:-right-6"
                style={{ animationDelay: "1s" }}
              >
                <div
                  className="transition-transform duration-200 ease-out will-change-transform"
                  style={
                    reducedMotion
                      ? undefined
                      : { transform: `translate(${px * 12}px, ${py * 10}px)` }
                  }
                >
                  <div
                    className="bg-card backdrop-blur-lg rounded-2xl p-3 sm:p-4 shadow-glow border border-secondary/20"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    role="presentation"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-secondary rounded-xl flex items-center justify-center">
                        <Sparkles className="text-white" size={22} />
                      </div>
                      <div>
                        <div className="text-sm sm:text-lg font-bold">Creative</div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground">Innovator</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glows */}
              <div className="absolute -top-6 -right-6 w-20 sm:w-28 h-20 sm:h-28 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute -bottom-6 -left-6 w-24 sm:w-32 h-24 sm:h-32 bg-accent/20 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1.5s" }}
              ></div>
              <div className="absolute top-1/2 -right-10 w-16 sm:w-24 h-16 sm:h-24 bg-primary/20 rounded-full blur-2xl"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
