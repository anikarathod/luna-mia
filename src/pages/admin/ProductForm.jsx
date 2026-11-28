import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category_id: "",
    included_items: "",
    customisation_options: "",
    packaging_info: "",
    available: true,
    is_featured: false,
    is_bestseller: false,
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newImageFiles, setNewImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    supabase.from("categories").select("id, name").then(({ data }) => {
      setCategories(data || []);
    });

    if (isEditing) {
      supabase.from("products").select("*, product_images(*)").eq("id", id).single()
        .then(({ data }) => {
          if (data) {
            setForm({
              ...data,
              included_items: (data.included_items || []).join(", "),
            });
            setExistingImages(data.product_images || []);
          }
          setLoading(false);
        });
    }
  }, [id, isEditing]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleImageSelect(e) {
    const files = Array.from(e.target.files);
    setNewImageFiles((prev) => [...prev, ...files]);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...previews]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const productData = {
        name: form.name,
        price: Number(form.price),
        description: form.description,
        category_id: form.category_id || null,
        included_items: form.included_items.split(",").map(s => s.trim()).filter(Boolean),
        customisation_options: form.customisation_options,
        packaging_info: form.packaging_info,
        available: form.available,
        is_featured: form.is_featured,
        is_bestseller: form.is_bestseller,
      };

      let productId = id;

      if (isEditing) {
        const { error } = await supabase.from("products").update(productData).eq("id", id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase.from("products").insert([productData]).select().single();
        if (error) throw error;
        if (!data) throw new Error("Could not save product. Check database permissions.");
        productId = data.id;
      }

      if (newImageFiles.length > 0) {
        for (let i = 0; i < newImageFiles.length; i++) {
          const file = newImageFiles[i];
          const fileExt = file.name.split('.').pop();
          const fileName = `${productId}-${Math.random()}.${fileExt}`;
          
          const { error: uploadError } = await supabase.storage.from("products").upload(fileName, file);
          if (uploadError) throw uploadError;

          const { data: urlData } = supabase.storage.from("products").getPublicUrl(fileName);

          const { error: imgError } = await supabase.from("product_images").insert([{
            product_id: productId,
            image_url: urlData.publicUrl,
            display_order: existingImages.length + i
          }]);
          
          if (imgError) throw imgError;
        }
      }

      navigate("/admin/products");
    } catch (error) {
      alert("Error saving product: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  async function removeExistingImage(imgId, url) {
    if (!window.confirm("Remove this image?")) return;
    const fileName = url.split('/').pop();
    await supabase.storage.from("products").remove([fileName]);
    await supabase.from("product_images").delete().eq("id", imgId);
    setExistingImages((prev) => prev.filter((img) => img.id !== imgId));
  }

  if (loading) return <div className="p-10 text-center text-champagne font-serif animate-pulse">Loading form...</div>;

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-beige pb-6">
        <div>
          <Link to="/admin/products" className="text-champagne text-xs font-medium tracking-wider hover:text-chocolate transition-colors flex items-center gap-1 mb-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            BACK TO PRODUCTS
          </Link>
          <h1 className="font-serif text-3xl text-chocolate">
            {isEditing ? "Edit Product" : "Add New Product"}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* BASIC INFO */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-5">
          <div className="border-b border-beige pb-3 mb-4">
            <h2 className="font-serif text-xl text-chocolate">Basic Information</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Product Name</label>
              <input required name="name" value={form.name} onChange={handleChange} className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Price (₹)</label>
              <input required type="number" name="price" value={form.price} onChange={handleChange} className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Category</label>
            <select name="category_id" value={form.category_id} onChange={handleChange} className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors cursor-pointer">
              <option value="">Select a category...</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Description</label>
            <textarea required name="description" value={form.description} onChange={handleChange} rows="3" className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"></textarea>
          </div>
        </div>

        {/* DETAILS */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-5">
          <div className="border-b border-beige pb-3 mb-4">
            <h2 className="font-serif text-xl text-chocolate">Product Details</h2>
          </div>

          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">What's Inside (Comma Separated)</label>
            <input name="included_items" value={form.included_items} onChange={handleChange} placeholder="e.g. Candle, Chocolates, Dried Flowers" className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Customisation Options</label>
              <textarea name="customisation_options" value={form.customisation_options} onChange={handleChange} rows="2" className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"></textarea>
            </div>
            <div>
              <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Packaging Info</label>
              <textarea name="packaging_info" value={form.packaging_info} onChange={handleChange} rows="2" className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"></textarea>
            </div>
          </div>
        </div>

        {/* VISIBILITY & IMAGES */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-soft border border-beige/50 space-y-6">
          
          {/* Toggles */}
          <div className="flex flex-wrap gap-6 pb-6 border-b border-beige">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-10 h-6 rounded-full transition-colors relative ${form.available ? 'bg-chocolate' : 'bg-gray-300'}`}>
                <input type="checkbox" name="available" checked={form.available} onChange={handleChange} className="hidden" />
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${form.available ? 'translate-x-5' : 'translate-x-1'}`} />
              </div>
              <span className="text-sm text-chocolate font-medium group-hover:text-espresso">Available</span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-10 h-6 rounded-full transition-colors relative ${form.is_featured ? 'bg-chocolate' : 'bg-gray-300'}`}>
                <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} className="hidden" />
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${form.is_featured ? 'translate-x-5' : 'translate-x-1'}`} />
              </div>
              <span className="text-sm text-chocolate font-medium group-hover:text-espresso">Featured on Homepage</span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-10 h-6 rounded-full transition-colors relative ${form.is_bestseller ? 'bg-chocolate' : 'bg-gray-300'}`}>
                <input type="checkbox" name="is_bestseller" checked={form.is_bestseller} onChange={handleChange} className="hidden" />
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${form.is_bestseller ? 'translate-x-5' : 'translate-x-1'}`} />
              </div>
              <span className="text-sm text-chocolate font-medium group-hover:text-espresso">Bestseller</span>
            </label>
          </div>

          {/* Images */}
          <div>
            <label className="block text-xs font-medium text-chocolate mb-3 uppercase tracking-wider">Product Images</label>
            
            <div className="flex gap-4 mb-4 flex-wrap">
              {existingImages.map(img => (
                <div key={img.id} className="relative group">
                  <img src={img.image_url} alt="" className="w-24 h-24 object-cover rounded-xl border border-beige" />
                  <button type="button" onClick={() => removeExistingImage(img.id, img.image_url)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-md">✕</button>
                </div>
              ))}
              {imagePreviews.map((url, i) => (
                <div key={i} className="relative">
                  <img src={url} alt="" className="w-24 h-24 object-cover rounded-xl border border-champagne" />
                  <span className="absolute -top-2 -right-2 bg-champagne text-espresso text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">NEW</span>
                </div>
              ))}
            </div>

            <label className="flex items-center justify-center w-full h-32 px-4 transition bg-[#FAF7F2] border-2 border-beige border-dashed rounded-xl appearance-none cursor-pointer hover:border-champagne hover:bg-white focus:outline-none">
              <div className="flex flex-col items-center space-y-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-champagne" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-espresso/60 font-medium">Click to upload images</span>
              </div>
              <input type="file" multiple accept="image/*" onChange={handleImageSelect} className="hidden" />
            </label>
          </div>

        </div>

        <div className="flex justify-end pt-4">
          <button type="submit" disabled={saving} className="bg-chocolate text-cream px-10 py-4 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-md font-medium w-full md:w-auto">
            {saving ? "Saving Product..." : (isEditing ? "Save Changes" : "Create Product")}
          </button>
        </div>

      </form>
    </div>
  );
}