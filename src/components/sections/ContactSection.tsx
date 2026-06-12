"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import { contactInfo } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <SectionWrapper id="contact">
      <SectionTitle title="Contact Me" />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact form */}
        <div>
          <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-[#888]">
            Send a Message
          </h3>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 rounded-sm bg-green-50 p-8 text-center"
            >
              <CheckCircle size={48} className="text-green-500" />
              <p className="text-lg font-medium text-green-700">
                Message sent successfully!
              </p>
              <p className="text-sm text-green-600">
                Thank you for reaching out. I&apos;ll get back to you soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-wider text-[#999]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#ddd] px-4 py-3 text-sm text-[#444] outline-none transition-colors focus:border-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-wider text-[#999]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#ddd] px-4 py-3 text-sm text-[#444] outline-none transition-colors focus:border-primary"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#999]">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#ddd] px-4 py-3 text-sm text-[#444] outline-none transition-colors focus:border-primary"
                  placeholder="Project inquiry"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#999]">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-sm border border-[#ddd] px-4 py-3 text-sm text-[#444] outline-none transition-colors focus:border-primary"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-3 text-sm font-medium uppercase tracking-wider text-white shadow-material transition-shadow hover:shadow-material-lg"
              >
                <Send size={16} />
                Send Message
              </motion.button>
            </form>
          )}
        </div>

        {/* Contact info + map */}
        <div>
          <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-[#888]">
            Get In Touch
          </h3>

          <div className="mb-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#999]">
                  Address
                </span>
                <span className="text-sm text-[#555]">{contactInfo.address}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#999]">
                  Email
                </span>
                <span className="text-sm text-[#555]">{contactInfo.email}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#999]">
                  Phone
                </span>
                <span className="text-sm text-[#555]">{contactInfo.phone}</span>
              </div>
            </div>
          </div>

          {/* Map placeholder using OpenStreetMap embed */}
          <div className="overflow-hidden rounded-sm shadow-material">
            <iframe
              title="Location map"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${contactInfo.lng - 0.05}%2C${contactInfo.lat - 0.03}%2C${contactInfo.lng + 0.05}%2C${contactInfo.lat + 0.03}&layer=mapnik&marker=${contactInfo.lat}%2C${contactInfo.lng}`}
              className="h-64 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
