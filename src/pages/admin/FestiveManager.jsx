import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function FestiveManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    banner_text: "",
    banner_link: "",
  });

  // Quick presets for common festivals
  const presets = [
    { label: "Christmas Sale", text: "🎄 Christmas Sale: Flat 20% Off All Hampers!", link: "/shop" },
    { label: "Valentine's Day", text: "💖 Valentine's Special: Curated Gift Boxes for Your Loved One", link: "/shop" },
    { label: "Diwali Special", text: "✨ Diwali Gift Hampers: Pre-book Now to Avoid Disappointment", link: "/shop" },
    { label: "New Year Offer", text: "🥂 New Year, New Hampers: Flat ₹200 Off on Orders Above ₹1999", link: "/shop" },
  ];

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from("homepage_content")
        .select("banner_text, banner_link")
        .eq("id", 1)
        .maybeSingle();

      if (data) {
        setForm({
          banner_text: data.banner_text || "",
          banner_link: data.banner_link || "",
        });
      }
      setLoading(false);
    }
    fetchContent();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function applyPreset(preset) {
    setForm({ banner_text: preset.text, banner_link: preset.link });
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase.from("homepage_content").upsert({
        id: 1,
        banner_text: form.banner_text,
        banner_link: form.banner_link,
      });

      if (error) throw error;
      setMessage("Festive banner updated successfully!");
    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleRemove() {
    if (!window.confirm("Remove the festive banner from the website?")) return;
    setSaving(true);
    await supabase.from("homepage_content").upsert({ id: 1, banner_text: "", banner_link: "" });
    setForm({ banner_text: "", banner_link: "" });
    setSaving(false);
    setMessage("Banner removed.");
  }

  if (loading) return <div className="p-8 text-center text-champagne font-serif animate-pulse">Loading...</div>;

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="border-b border-beige pb-6">
        <h1 className="font-serif text-3xl text-chocolate mb-1">Festive Announcement Banner</h1>
        <p className="text-espresso/60 text-sm">Control the scrolling banner at the top of the website. Perfect for holiday sales.</p>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium ${message.includes("Error") ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
          {message}
        </div>
      )}

      {/* Quick Presets */}
      <div className="bg-white p-6 rounded-2xl shadow-soft border border-beige/50">
        <h2 className="font-serif text-lg text-chocolate mb-4">Quick Presets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className="text-left p-4 rounded-xl border border-beige hover:border-champagne hover:bg-[#FAF7F2] transition-colors text-sm font-medium text-chocolate"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Banner Form */}
      <form onSubmit={handleSave} className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-5">
        <h2 className="font-serif text-lg text-chocolate mb-2">Customize Banner</h2>
        
        <div>
          <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Banner Text</label>
          <input 
            name="banner_text" 
            value={form.banner_text} 
            onChange={handleChange} 
            placeholder="e.g. Christmas Sale: Flat 20% Off!" 
            className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
          />
          <p className="text-[10px] text-espresso/40 mt-2">This text will scroll across the top of the site.</p>
        </div>

        <div>
          <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Link (Where it goes when clicked)</label>
          <input 
            name="banner_link" 
            value={form.banner_link} 
            onChange={handleChange} 
            placeholder="e.g. /shop" 
            className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
          />
        </div>

        <div className="flex flex-col md:flex-row gap-3 justify-between pt-4">
          <button 
            type="button" 
            onClick={handleRemove}
            disabled={saving || !form.banner_text}
            className="text-red-500 hover:text-red-700 text-xs font-medium uppercase tracking-wider disabled:opacity-30"
          >
            Remove Banner
          </button>
          
          <button 
            type="submit" 
            disabled={saving} 
            className="bg-chocolate text-cream px-8 py-3 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-md font-medium"
          >
            {saving ? "Saving..." : "Save Banner"}
          </button>
        </div>
      </form>

      {/* Live Preview */}
      {form.banner_text && (
        <div className="bg-white p-6 rounded-2xl shadow-soft border border-beige/50">
          <h2 className="font-serif text-lg text-chocolate mb-4">Live Preview</h2>
          <div className="bg-chocolate text-cream text-center py-3 px-4 rounded-xl text-[10px] tracking-widest uppercase">
            {form.banner_text}
          </div>
        </div>
      )}

    </div>
  );
}