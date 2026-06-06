import { useRef, useState } from "react";
import { Send, Sparkles, Mail, Github, Linkedin, Phone } from "lucide-react";
import emailjs, { init, sendForm } from "emailjs-com";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "";
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "";
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "";

const contactMethods = [
  {
    title: "GitHub",
    href: "https://github.com/Shreeram-Machak",
    label: "github.com/Shreeram-Machak",
    icon: Github,
    external: true,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/shreeram-machak-ab860b378",
    label: "linkedin.com/in/shreeram-machak-ab860b378",
    icon: Linkedin,
    external: true,
  },
  {
    title: "Email",
    href: "mailto:shrirammachak77@gmail.com",
    label: "shrirammachak77@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "Phone",
    href: "tel:+911234567890",
    label: "+91 12345 67890",
    icon: Phone,
    external: false,
  },
];

const isEmailJsConfigured =
  serviceId.length > 0 && templateId.length > 0 && publicKey.length > 0;

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const fd = new FormData(form);
    const fromName = String(fd.get("from_name") ?? "").trim();
    const replyTo = String(fd.get("reply_to") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!isEmailJsConfigured) {
      setStatus("error");
      setStatusMessage(
        "EmailJS is not configured. Copy .env.example to .env and add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY."
      );
      return;
    }

    init(publicKey);
    setStatus("sending");
    setStatusMessage("");

    try {
      await sendForm(serviceId, templateId, form, publicKey);

      setStatus("success");
      setStatusMessage("Message sent successfully. Thank you!");
      form.reset();
    } catch (error: unknown) {
      console.error("EmailJS error:", error);
      const text =
        error &&
        typeof error === "object" &&
        "text" in error &&
        typeof (error as { text: unknown }).text === "string"
          ? (error as { text: string }).text
          : "";
      setStatus("error");
      setStatusMessage(
        import.meta.env.DEV && text
          ? `Could not send: ${text}`
          : "Sorry, the message could not be sent. Check your EmailJS template field names (from_name, reply_to, message) and service connection, or email me directly."
      );
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-14 sm:py-20">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -left-10 sm:-left-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-10 sm:-right-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center animate-fade-in sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Let&apos;s Connect</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5">
            Get in <span className="gradient-primary bg-clip-text">Touch</span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
            Have a project, opportunity, or question? Send a message and I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div className="rounded-3xl border border-border/50 bg-card/70 p-5 shadow-soft backdrop-blur-sm sm:p-8">
            <h3 className="mb-4 text-xl font-semibold sm:text-2xl">Contact Details</h3>
            <p className="text-muted-foreground mb-6">
              Reach out directly through any of the contacts below, or send a message using the form.
            </p>

            <div className="grid gap-3 mb-6">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.title}
                    href={method.href}
                    aria-label={`Open ${method.title}`}
                    className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-border/50 bg-muted/50 px-3 py-4 text-base text-foreground transition hover:border-primary hover:bg-primary/5 sm:px-4"
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-base">{method.title}</p>
                        <p className="break-all text-xs text-muted-foreground sm:text-sm">{method.label}</p>
                      </div>
                    </div>
                    <span className="flex-shrink-0 text-sm font-semibold text-primary">Open</span>
                  </a>
                );
              })}
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-2xl bg-muted/50 p-4">
                <p className="font-medium">Location</p>
                <p>Karnataka, India</p>
              </div>
              <div className="rounded-2xl bg-muted/50 p-4">
                <p className="font-medium">Response Time</p>
                <p>Usually within 24-48 hours</p>
              </div>
              <div className="rounded-2xl bg-muted/50 p-4">
                <p className="font-medium">Available For</p>
                <p>Freelance, internships, collaborations, and full-time roles</p>
              </div>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-border/50 bg-card/70 p-5 shadow-soft backdrop-blur-sm sm:space-y-6 sm:p-8">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                Name
              </label>
              <input
                id="name"
                name="from_name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                Email
              </label>
              <input
                id="email"
                name="reply_to"
                type="email"
                required
                placeholder="Your email address"
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="Write your message"
                className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending" || !isEmailJsConfigured}
                title={
                  !isEmailJsConfigured
                    ? "Add EmailJS keys to .env to send messages directly from the website."
                    : undefined
                }
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send className="mr-2 h-4 w-4" />
                {status === "sending"
                  ? "Sending..."
                  : isEmailJsConfigured
                    ? "Send Message"
                    : "Configure EmailJS"}
              </button>
              {statusMessage && (
                <p className={`text-sm ${status === "success" ? "text-emerald-500" : "text-destructive-500"}`}>
                  {statusMessage}
                </p>
              )}
            </div>

            {isEmailJsConfigured ? (
              <p className="text-xs text-muted-foreground">Messages are sent securely via EmailJS.</p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Copy <code className="rounded bg-muted px-1">.env.example</code> to <code className="rounded bg-muted px-1">.env</code>, then add
                <code className="rounded bg-muted px-1">VITE_EMAILJS_SERVICE_ID</code>,
                <code className="rounded bg-muted px-1">VITE_EMAILJS_TEMPLATE_ID</code>, and
                <code className="rounded bg-muted px-1">VITE_EMAILJS_PUBLIC_KEY</code>.
                  Without those values, direct in-browser sending is disabled.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
