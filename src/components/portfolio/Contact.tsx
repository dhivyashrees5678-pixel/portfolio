import { useState } from "react";
import { Mail, Linkedin, Github, Box, ExternalLink, Copy, Check, Send } from "lucide-react";

const EMAIL = "dhivyashree.s5678@gmail.com";

const socials = [
  {
    label: "LinkedIn",
    handle: "in/sdhivyashree",
    url: "https://www.linkedin.com/in/sdhivyashree",
    Icon: Linkedin,
  },
  {
    label: "GrabCAD",
    handle: "dhivya.shree.s-2",
    url: "https://grabcad.com/dhivya.shree.s-2",
    Icon: Box,
  },
  {
    label: "GitHub",
    handle: "dhivyashrees5678-pixel",
    url: "https://github.com/dhivyashrees5678-pixel",
    Icon: Github,
  },
];

const mailOptions = [
  {
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Hello Dhivya — Let's collaborate")}`,
  },
  {
    label: "Outlook",
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}`,
  },
  {
    label: "Yahoo Mail",
    href: `https://compose.mail.yahoo.com/?to=${EMAIL}`,
  },
  {
    label: "Default mail app",
    href: `mailto:${EMAIL}?subject=${encodeURIComponent("Hello Dhivya")}`,
  },
];

const Contact = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  const submitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const n = name.trim();
    const em = senderEmail.trim();
    const msg = message.trim();
    if (!n || n.length > 100) return setFormError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || em.length > 255)
      return setFormError("Please enter a valid email.");
    if (!msg || msg.length > 2000) return setFormError("Please enter a message.");
    const subject = `Portfolio message from ${n}`;
    const body = `Name: ${n}\nEmail: ${em}\n\n${msg}`;
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="contact" className="relative bg-gradient-hero text-primary-foreground py-32 overflow-hidden noise">
      <div className="absolute inset-0 grid-lines opacity-10" aria-hidden />
      <div className="container relative">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-8">— Get in touch</p>
        <h2 className="font-display text-6xl md:text-8xl lg:text-9xl font-semibold leading-[0.9] tracking-tighter text-balance max-w-5xl">
          Let's design something that <em className="text-accent not-italic">moves</em>.
        </h2>

        <div className="mt-16 grid lg:grid-cols-2 gap-8 items-start">
          {/* LEFT column: existing email + socials stacked */}
          <div className="grid gap-6">
          {/* Contact button — opens mail-client picker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-haspopup="menu"
              className="w-full text-left group block neon-outline rounded-sm p-8 hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <div className="flex items-start justify-between">
                <p className="font-mono text-xs uppercase tracking-widest opacity-60 mb-4">Email</p>
                <Mail className="h-5 w-5 opacity-70 group-hover:opacity-100" />
              </div>
              <p className="font-display text-2xl md:text-3xl break-all">{EMAIL}</p>
              <p className="font-mono text-xs uppercase tracking-widest mt-6 opacity-70">
                → {open ? "Choose your mail app" : "Click to send a message"}
              </p>
            </button>

            {open && (
              <div
                role="menu"
                className="absolute z-20 left-0 right-0 mt-2 bg-background text-foreground border border-border shadow-elegant overflow-hidden animate-fade-up"
              >
                {mailOptions.map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-5 py-4 border-b border-border last:border-b-0 hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest">{m.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
                <button
                  onClick={copy}
                  role="menuitem"
                  className="w-full flex items-center justify-between px-5 py-4 border-t border-border bg-secondary/40 hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <span className="font-mono text-xs uppercase tracking-widest">
                    {copied ? "Copied!" : "Copy email address"}
                  </span>
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            )}
          </div>

          {/* Social links — icon style */}
          <div className="border border-primary-foreground/20 p-8">
            <p className="font-mono text-xs uppercase tracking-widest opacity-60 mb-6">Connect</p>
            <ul className="space-y-4">
              {socials.map(({ label, handle, url, Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${handle}`}
                    className="group flex items-center gap-4 -mx-2 px-2 py-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <span className="grid place-items-center h-10 w-10 border border-primary-foreground/30 group-hover:border-accent-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-display text-lg leading-tight">{label}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-widest opacity-70 truncate">
                        {handle}
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>

          {/* RIGHT column: direct message form */}
          <form
            onSubmit={submitMessage}
            className="border border-primary-foreground/20 bg-primary-foreground/5 backdrop-blur-sm p-6 md:p-8 space-y-5"
          >
            <p className="font-mono text-xs uppercase tracking-widest opacity-60">Direct message</p>
            <h3 className="font-display text-2xl md:text-3xl leading-tight">
              Send me a note <em className="text-accent not-italic">straight to my inbox</em>.
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={100}
                  required
                  placeholder="Your name"
                  className="mt-2 w-full bg-background/10 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">Email</span>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  maxLength={255}
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full bg-background/10 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </label>
            </div>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">Message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={2000}
                required
                rows={5}
                placeholder="Tell me about your project, idea or opportunity…"
                className="mt-2 w-full bg-background/10 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors resize-y"
              />
            </label>
            {formError && (
              <p className="font-mono text-xs text-accent" role="alert">{formError}</p>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] neon-accent rounded-sm hover:opacity-90 transition-opacity"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-50">
              Opens your mail composer pre-filled — sends to {EMAIL}
            </p>
          </form>
        </div>

        <footer className="mt-32 pt-8 border-t border-primary-foreground/15 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest opacity-60">
          <span>© {new Date().getFullYear()} Dhivya Shree S</span>
          <span>Design Engineer · India</span>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
