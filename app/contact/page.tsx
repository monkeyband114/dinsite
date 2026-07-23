"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import emailjs from "@emailjs/browser";
import PageHero from "@/components/site/PageHero";
import FadeIn from "@/components/anim/FadeIn";
import Magnetic from "@/components/anim/Magnetic";
import { contact } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: contact.email,
        },
        "YOUR_USER_ID", // Replace with your EmailJS public key
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending email:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero
        label="Contact"
        lines={[
          "Let’s build",
          <span key="l2">
            something{" "}
            <em className="font-serif font-normal italic text-sky">rare.</em>
          </span>,
        ]}
        sub="Tell us what you’re making. We reply within one business day — usually faster."
      />

      <section className="container-x pb-28 sm:pb-40">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <FadeIn>
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              <div>
                <label htmlFor="name" className="label-mono">
                  01 — Your name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Ada Lovelace"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-line mt-2"
                />
              </div>

              <div>
                <label htmlFor="email" className="label-mono">
                  02 — Your email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="ada@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input-line mt-2"
                />
              </div>

              <div>
                <label htmlFor="message" className="label-mono">
                  03 — About the project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="What are we building? Timeline? Budget range?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="input-line mt-2 resize-none"
                />
              </div>

              <div className="flex items-center gap-6">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="rounded-full bg-bone px-10 py-4 text-sm font-medium text-void transition-colors duration-300 hover:bg-sky disabled:opacity-50">
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </Magnetic>

                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="font-mono text-xs uppercase tracking-[0.2em] text-sky">
                      Received — talk soon.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="font-mono text-xs uppercase tracking-[0.2em] text-red-400">
                      Something broke — email us directly.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </FadeIn>

          <FadeIn staggerChildren stagger={0.12} className="flex flex-col gap-10">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-5 w-5 text-sky" />
              <div>
                <h3 className="label-mono">Email</h3>
                <a
                  href={`mailto:${contact.email}`}
                  className="link-sweep mt-2 inline-block text-lg text-bone/80 hover:text-bone">
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 text-sky" />
              <div>
                <h3 className="label-mono">Phone</h3>
                <p className="mt-2 text-lg text-bone/80">{contact.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 text-sky" />
              <div>
                <h3 className="label-mono">Studio</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-bone/80">
                  {contact.address}
                </p>
              </div>
            </div>

            <div className="border-t border-line pt-8">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-bone/20 px-7 py-3.5 text-sm transition-colors duration-300 hover:border-sky hover:bg-sky hover:text-void">
                <MessageCircle className="h-4 w-4 text-sky transition-colors group-hover:text-void" />
                Chat on WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
