import { useState } from "react";
import { supabase } from "../lib/supabase";
import SectionHeading from "../components/SectionHeading";
import { generalEnquiryLink } from "../lib/enquiry";

export default function Contact() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", msg: "" });
    
    const { error } = await supabase.from("enquiries").insert([form]);
    
    setSending(false);
    if (error) {
      setStatus({ type: "error", msg: "Something went wrong. Please email us directly." });
    } else {
      setStatus({ type: "success", msg: "Thank you! We'll be in touch within 24 hours." });
      setForm({ name: "", contact: "", message: "" });
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
      <SectionHeading 
        eyebrow="GET IN TOUCH" 
        title="Contact Us" 
        subtitle="Questions, custom requests, or just want to say hello? We'd love to hear from you." 
      />

      <div className="grid md:grid-cols-5 gap-8 md:gap-12 mt-12">
        
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="md:col-span-3 bg-white rounded-3xl p-6 md:p-10 shadow-soft border border-beige/50">
          <div className="space-y-6">
            <div>
              <label className="block text-xs md:text-sm font-medium text-chocolate mb-2 tracking-wide">Your Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-chocolate mb-2 tracking-wide">Email or Phone</label>
              <input
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="jane@example.com"
                className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-chocolate mb-2 tracking-wide">Your Message</label>
              <textarea
                required
                rows="5"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us what you're looking for..."
                className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"
              />
            </div>

            <button 
              disabled={sending} 
              className="w-full bg-chocolate text-cream rounded-full py-3.5 text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-md"
            >
              {sending ? "Sending..." : "Send Enquiry"}
            </button>

            {status.msg && (
              <p className={`mt-4 text-sm text-center font-medium ${status.type === "success" ? "text-green-700" : "text-red-600"}`}>
                {status.msg}
              </p>
            )}
          </div>
        </form>

        {/* Contact Details */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Email Card */}
          <div className="bg-[#FAF7F2] border border-beige/50 rounded-2xl p-6 md:p-8">
            <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="#68482E" strokeWidth="1.5" className="w-5 h-5">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-chocolate mb-2">Prefer Email?</h3>
            <p className="text-sm text-espresso/70 mb-5 leading-relaxed">Send us an enquiry with your details and we'll reply within 24 hours.</p>
            <a href={generalEnquiryLink()} className="inline-block border-b border-chocolate text-chocolate pb-1 text-xs tracking-widest uppercase hover:text-champagne hover:border-champagne transition-colors">
              Email Us Directly
            </a>
          </div>

          {/* Details Card */}
          <div className="bg-[#FAF7F2] border border-beige/50 rounded-2xl p-6 md:p-8">
            <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="#68482E" strokeWidth="1.5" className="w-5 h-5">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-chocolate mb-4">Find Us</h3>
            <ul className="text-sm text-espresso/80 space-y-4">
              <li className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-champagne mb-1">Email</span>
                <a href="mailto:hello@lunamia.in" className="hover:text-chocolate transition-colors">hello@lunamia.in</a>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-champagne mb-1">Instagram</span>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-chocolate transition-colors">@lunamia</a>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-champagne mb-1">Location</span>
                <span>Goa, India</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}