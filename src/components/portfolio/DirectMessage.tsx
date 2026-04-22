import { useState } from "react";
import { Send } from "lucide-react";

const EMAIL = "dhivyashree.s5678@gmail.com";

const DirectMessage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length > 100) {
      setError("Please enter your name (max 100 characters).");
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(trimmedEmail) || trimmedEmail.length > 255) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!trimmedMessage || trimmedMessage.length > 2000) {
      setError("Please enter a message (max 2000 characters).");
      return;
    }

    const subject = `Portfolio message from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative bg-background text-foreground py-24">
      <div className="container max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6">— Direct message</p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[0.95] tracking-tighter mb-10">
          Send a message <em className="text-accent not-italic">straight to my inbox</em>.
        </h2>

        <form onSubmit={onSubmit} className="border border-border p-6 md:p-8 space-y-5 bg-card">
          <div className="grid md:grid-cols-2 gap-5">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
                className="mt-2 w-full bg-background border border-border px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                required
                className="mt-2 w-full bg-background border border-border px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={2000}
              required
              rows={6}
              className="mt-2 w-full bg-background border border-border px-4 py-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors resize-y"
              placeholder="Tell me about your project, idea or opportunity…"
            />
          </label>

          {error && (
            <p className="font-mono text-xs text-destructive" role="alert">{error}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Opens your mail composer pre-filled — sends directly to {EMAIL}
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] neon-accent rounded-sm hover:opacity-90 transition-opacity"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default DirectMessage;
