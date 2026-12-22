"use client";
import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

const EmailSection = () => {
  const { hero, contact } = portfolioData;
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSending(true);

    const data = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setEmailSubmitted(true);
        e.target.reset();
      } else {
        setErrorMsg(result.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setErrorMsg("Network error while sending message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="grid md:grid-cols-2 py-8 gap-8 relative">
      <div className="section-box p-8 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--primary-color))]">
            Contact
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-2 mb-4">
            {contact.title}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
            {contact.description}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">
            Connect on Socials
          </p>
          <div className="flex flex-row gap-3.5">
            {[
              { href: hero.socialLinks.github, icon: <FaGithub size={20} />, label: "GitHub" },
              { href: hero.socialLinks.linkedin, icon: <FaLinkedin size={20} />, label: "LinkedIn" },
              { href: hero.socialLinks.instagram, icon: <FaInstagram size={20} />, label: "Instagram" },
              { href: hero.socialLinks.facebook, icon: <FaFacebook size={20} />, label: "Facebook" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="btn-hover-animation w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-gray-300 hover:border-[rgb(var(--primary-color))] hover:bg-[rgb(var(--primary-color))] hover:text-black"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="section-box p-8">
        {emailSubmitted ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-8">
            <div className="w-14 h-14 rounded-full bg-[rgba(var(--primary-color),0.15)] border border-[rgb(var(--primary-color))] flex items-center justify-center text-[rgb(var(--primary-color))] text-2xl mb-4">
              ✓
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
            <p className="text-gray-400 text-sm mb-6">
              Thanks for reaching out. I&apos;ll get back to you at my earliest convenience.
            </p>
            <button
              type="button"
              onClick={() => setEmailSubmitted(false)}
              className="px-5 py-2 rounded-full border border-white/20 text-sm text-white hover:border-[rgb(var(--primary-color))]"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="text-gray-300 block mb-2 text-sm font-medium">
                Your Email
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                disabled={sending}
                className="bg-[#0d1310] border border-white/10 placeholder-gray-500 text-gray-100 text-sm rounded-xl block w-full p-3 focus:border-[rgb(var(--primary-color))] focus:outline-none transition-colors"
                placeholder={contact.emailPlaceholder}
              />
            </div>

            <div>
              <label htmlFor="subject" className="text-gray-300 block text-sm mb-2 font-medium">
                Subject
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                disabled={sending}
                className="bg-[#0d1310] border border-white/10 placeholder-gray-500 text-gray-100 text-sm rounded-xl block w-full p-3 focus:border-[rgb(var(--primary-color))] focus:outline-none transition-colors"
                placeholder={contact.subjectPlaceholder}
              />
            </div>

            <div>
              <label htmlFor="message" className="text-gray-300 block text-sm mb-2 font-medium">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows="4"
                required
                disabled={sending}
                className="bg-[#0d1310] border border-white/10 placeholder-gray-500 text-gray-100 text-sm rounded-xl block w-full p-3 focus:border-[rgb(var(--primary-color))] focus:outline-none transition-colors"
                placeholder={contact.messagePlaceholder}
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-700/60 text-red-300 text-sm">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="btn-cyan w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default EmailSection;