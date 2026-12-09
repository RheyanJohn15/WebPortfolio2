"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function AboutContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const toastId = toast.loading("Sending message...");

    if (!name || !email || !message) {
      toast.update(toastId, {
        render: "All fields are required.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
      setLoading(false);
      return;
    }

    if (!isValidEmail(email)) {
      toast.update(toastId, {
        render: "Please enter a valid email address.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Failed");

      toast.update(toastId, {
        render: "Message sent successfully.",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.update(toastId, {
        render: "Failed to send message. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }

    setLoading(false);
  };

  const contacts = [
    {
      label: "Email",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
      icon: Mail,
    },
    {
      label: "Phone",
      value: site.contact.phone,
      href: `tel:${site.contact.phone}`,
      icon: Phone,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/rheyan-john-blanco",
      href: site.contact.linkedin,
      icon: Linkedin,
    },
    {
      label: "GitHub",
      value: "github.com/RheyanJohn15",
      href: site.contact.github,
      icon: Github,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-card/70 backdrop-blur-md"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(26_62%_56%/0.12),transparent_55%)]"
      />
      <div className="section-shell relative">
        <div className="mb-16 grid items-center gap-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden ring-1 ring-border md:mx-0">
            <Image
              src="/portf/rheyan.jpg"
              alt={site.name}
              fill
              className="object-cover"
              sizes="280px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div>
            <p className="section-kicker mb-4">About</p>
            <h2 className="display-title text-4xl md:text-5xl">{site.name}</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {site.summary}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {site.about[0]}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {site.about[1]}
            </p>
            <div className="mt-8 border-l-2 border-primary pl-5">
              <p className="text-xs font-semibold tracking-wide text-primary">Education</p>
              <h3 className="mt-2 font-display text-lg font-bold">
                {site.education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {site.education.school}
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {site.education.minor} · {site.education.dates}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-16">
          <div className="mb-10 max-w-xl">
            <p className="section-kicker mb-4">Contact</p>
            <h2 className="display-title text-4xl md:text-5xl">Build with me</h2>
            <p className="mt-4 text-muted-foreground">
              Open to product engineering, technical leadership, full-stack roles, and
              consulting on SaaS, DevOps, and AI-powered systems.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="space-y-5">
              {contacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="group flex items-start gap-4"
                >
                  <span className="mt-0.5 bg-background p-2.5 text-primary ring-1 ring-border transition-colors group-hover:ring-primary/50">
                    <item.icon size={16} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="text-sm text-foreground transition-colors group-hover:text-primary">
                      {item.value}
                    </span>
                  </span>
                </a>
              ))}
              <Button
                asChild
                variant="outline"
                className="mt-3 rounded-none border-primary/40 text-primary hover:bg-primary/10"
              >
                <a href={site.resumePath} download>
                  Download resume
                </a>
              </Button>
            </div>

            <form
              onSubmit={sendEmail}
              className="flex flex-col gap-4 bg-background/60 p-6 ring-1 ring-border"
            >
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-none bg-card"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="rounded-none bg-card"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message"
                  rows={5}
                  className="rounded-none bg-card"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="self-start rounded-none"
              >
                {loading ? "Sending..." : "Send message"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer
        theme="dark"
        position="bottom-right"
        toastStyle={{
          background: "hsl(230 18% 9%)",
          border: "1px solid hsl(225 14% 20%)",
          color: "hsl(32 28% 92%)",
          fontFamily: "var(--font-sans)",
        }}
      />
    </section>
  );
}
