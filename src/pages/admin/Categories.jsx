import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  async function fetchCategories() {
    setLoading(true);
    const { data } = await supabase.from("categories").select("*").order("display_order");
    setCategories(data || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setSaving(true);

    try {
      let imageUrl = "";
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `cat-${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage.from("categories").upload(fileName, file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("categories").getPublicUrl(fileName);
        imageUrl = data.publicUrl;
      }

      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

      const { error } = await supabase.from("categories").insert([{
        name,
        slug,
        description,
        image_url: imageUrl,
        display_order: categories.length,
      }]);

      if (error) throw error;
      
      setName("");
      setDescription("");
      setFile(null);
      fetchCategories();
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, url) {
    if (!window.confirm("Delete this category? This cannot be undone.")) return;
    if (url) {
      const fileName = url.split('/').pop();
      await supabase.storage.from("categories").remove([fileName]);
    }
    await supabase.from("categories").delete().eq("id", id);
    fetchCategories();
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="border-b border-beige pb-6">
        <h1 className="font-serif text-3xl text-chocolate mb-1">Categories</h1>
        <p className="text-espresso/60 text-sm">Manage the collections shown on your homepage and shop.</p>
      </div>

      {/* Add Form */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50">
        <h2 className="font-serif text-xl text-chocolate mb-6">Add New Category</h2>
        <form onSubmit={handleAdd} className="grid md:grid-cols-12 gap-6 items-end">
          
          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Category Name</label>
            <input 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g. Birthday Hampers" 
              className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
            />
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Short Description</label>
            <input 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="e.g. Curated for celebrations" 
              className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
            />
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Cover Image</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setFile(e.target.files[0])} 
              className="block w-full text-sm text-espresso/60 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-beige file:text-chocolate hover:file:bg-champagne/30 transition-colors" 
            />
          </div>

          <div className="md:col-span-12 flex justify-end mt-2">
            <button 
              type="submit" 
              disabled={saving} 
              className="bg-chocolate text-cream px-8 py-3 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-md w-full md:w-auto"
            >
              {saving ? "Uploading..." : "+ Add Category"}
            </button>
          </div>
        </form>
      </div>

      {/* Categories List */}
      {loading ? (
        <div className="text-center py-10">
          <p className="text-champagne font-serif animate-pulse">Loading categories...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-beige/30 overflow-hidden group">
              
              {/* Image Container with Hover Delete */}
              <div className="aspect-[4/3] bg-[#FAF7F2] relative overflow-hidden">
                {c.image_url ? (
                  <img src={c.image_url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-espresso/20 font-serif text-sm">No Image</div>
                )}
                
                {/* Delete Overlay */}
                <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => handleDelete(c.id, c.image_url)} 
                    className="bg-white text-red-500 text-xs font-medium px-4 py-2 rounded-full hover:bg-red-50 transition-colors shadow-lg flex items-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>

              {/* Text Container */}
              <div className="p-4 text-center">
                <h3 className="font-serif text-chocolate text-sm md:text-base leading-tight truncate">{c.name}</h3>
                <p className="text-[10px] text-espresso/50 mt-1 truncate">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}