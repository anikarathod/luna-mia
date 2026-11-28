import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function HomepageManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    hero_heading: "",
    hero_subtext: "",
    hero_image_url: "",
    promo_heading: "",
    promo_text: "",
    promo_image_url: "",
    banner_text: "", // NEW
    banner_link: "", // NEW
  });

  const [heroFile, setHeroFile] = useState(null);
  const [promoFile, setPromoFile] = useState(null);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from("homepage_content")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (data) {
        setForm({
          hero_heading: data.hero_heading || "",
          hero_subtext: data.hero_subtext || "",
          hero_image_url: data.hero_image_url || "",
          promo_heading: data.promo_heading || "",
          promo_text: data.promo_text || "",
          promo_image_url: data.promo_image_url || "",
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

  async function uploadImage(file, bucketName) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const { error } = await supabase.storage.from(bucketName).upload(fileName, file);
    if (error) throw error;
    const { data } = supabase.storage.from(bucketName).getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      let updatedHeroUrl = form.hero_image_url;
      let updatedPromoUrl = form.promo_image_url;

      if (heroFile) {
        updatedHeroUrl = await uploadImage(heroFile, "homepage");
      }

      if (promoFile) {
        updatedPromoUrl = await uploadImage(promoFile, "homepage");
      }

      const { error } = await supabase.from("homepage_content").upsert({
        id: 1,
        hero_heading: form.hero_heading,
        hero_subtext: form.hero_subtext,
        hero_image_url: updatedHeroUrl,
        promo_heading: form.promo_heading,
        promo_text: form.promo_text,
        promo_image_url: updatedPromoUrl,
        banner_text: form.banner_text,
        banner_link: form.banner_link,
      });

      if (error) throw error;

      setForm((prev) => ({
        ...prev,
        hero_image_url: updatedHeroUrl,
        promo_image_url: updatedPromoUrl,
      }));
      setHeroFile(null);
      setPromoFile(null);
      setMessage("Homepage updated successfully!");
    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="p-8 text-center text-champagne font-serif animate-pulse">Loading homepage settings...</div>;

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="border-b border-beige pb-6">
        <h1 className="font-serif text-3xl text-chocolate mb-1">Homepage Manager</h1>
        <p className="text-espresso/60 text-sm">Update the banners, hero images, and promotional sections.</p>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium flex items-center gap-2 ${message.includes("Error") ? "bg-red-50 text-red-700 border border-red-100" : "bg-green-50 text-green-700 border border-green-100"}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d={message.includes("Error") ? "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" : "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"} />
          </svg>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* FESTIVE BANNER */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-4">
          <div className="border-b border-beige pb-3 mb-4">
            <h2 className="font-serif text-xl text-chocolate">Festive Announcement Banner</h2>
            <p className="text-xs text-espresso/50 mt-1">Shows as a scrolling bar at the top of the website.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Banner Text</label>
              <input 
                name="banner_text" 
                value={form.banner_text} 
                onChange={handleChange} 
                placeholder="e.g. Christmas Sale: Flat 20% Off!" 
                className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Banner Link</label>
              <input 
                name="banner_link" 
                value={form.banner_link} 
                onChange={handleChange} 
                placeholder="e.g. /shop" 
                className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
              />
            </div>
          </div>
        </div>

        {/* HERO SECTION */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-5">
          <div className="border-b border-beige pb-3 mb-4">
            <h2 className="font-serif text-xl text-chocolate">Hero Section</h2>
            <p className="text-xs text-espresso/50 mt-1">The large banner at the top of the homepage.</p>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Hero Heading</label>
            <input name="hero_heading" value={form.hero_heading} onChange={handleChange} placeholder="Thoughtful Gifts. Beautiful Moments." className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" />
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Hero Subtext</label>
            <textarea name="hero_subtext" value={form.hero_subtext} onChange={handleChange} rows="2" placeholder="Curated luxury gift hampers..." className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"></textarea>
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Hero Background Image</label>
            {form.hero_image_url && (
              <div className="mb-4 rounded-xl overflow-hidden border border-beige max-w-sm">
                <img src={form.hero_image_url} alt="Hero" className="w-full h-40 object-cover" />
              </div>
            )}
            <input type="file" accept="image/*" onChange={(e) => setHeroFile(e.target.files[0])} className="block w-full text-sm text-espresso/60 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-beige file:text-chocolate hover:file:bg-champagne/30 transition-colors" />
            <p className="text-[10px] text-espresso/40 mt-2">Recommended: 1920x1080px or larger. Landscape orientation.</p>
          </div>
        </div>

        {/* PROMO SECTION */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-5">
          <div className="border-b border-beige pb-3 mb-4">
            <h2 className="font-serif text-xl text-chocolate">Custom Hamper Promo Section</h2>
            <p className="text-xs text-espresso/50 mt-1">The full-width banner with the "Made For You" text.</p>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Promo Heading</label>
            <input name="promo_heading" value={form.promo_heading} onChange={handleChange} placeholder="Create a Custom Gift Hamper" className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" />
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Promo Text</label>
            <textarea name="promo_text" value={form.promo_text} onChange={handleChange} rows="2" placeholder="Personalise every detail..." className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"></textarea>
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Promo Image (Right side)</label>
            {form.promo_image_url && (
              <div className="mb-4 rounded-xl overflow-hidden border border-beige max-w-sm">
                <img src={form.promo_image_url} alt="Promo" className="w-full h-40 object-cover" />
              </div>
            )}
            <input type="file" accept="image/*" onChange={(e) => setPromoFile(e.target.files[0])} className="block w-full text-sm text-espresso/60 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-beige file:text-chocolate hover:file:bg-champagne/30 transition-colors" />
             <p className="text-[10px] text-espresso/40 mt-2">Recommended: 800x800px (Square).</p>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button type="submit" disabled={saving} className="bg-chocolate text-cream px-10 py-4 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-md font-medium w-full md:w-auto">
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>

      </form>
    </div>
  );
}