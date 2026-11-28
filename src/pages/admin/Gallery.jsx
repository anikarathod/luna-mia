import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  async function fetchImages() {
    setLoading(true);
    const { data } = await supabase.from("gallery_images").select("*").order("display_order");
    setImages(data || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchImages();
  }, []);

  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `gallery-${Math.random()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage.from("gallery").upload(fileName, file);
      if (uploadError) throw uploadError;
      
      const { data } = supabase.storage.from("gallery").getPublicUrl(fileName);
      
      await supabase.from("gallery_images").insert([{
        image_url: data.publicUrl,
        display_order: images.length,
      }]);
      
      fetchImages();
    } catch (error) {
      alert("Error uploading: " + error.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id, url) {
    if (!window.confirm("Delete this image? This will remove it from your homepage.")) return;
    const fileName = url.split('/').pop();
    await supabase.storage.from("gallery").remove([fileName]);
    await supabase.from("gallery_images").delete().eq("id", id);
    fetchImages();
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-beige pb-6">
        <div>
          <h1 className="font-serif text-3xl text-chocolate mb-1">Gallery</h1>
          <p className="text-espresso/60 text-sm">Manage the photos for the "Follow Our Journey" section.</p>
        </div>
        
        <label className={`bg-chocolate text-cream px-6 py-3 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors shadow-md cursor-pointer flex items-center gap-2 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          {uploading ? "Uploading..." : "Upload Image"}
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      {loading ? (
        <div className="text-center py-10">
          <p className="text-champagne font-serif animate-pulse">Loading gallery...</p>
        </div>
      ) : images.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-beige/50 p-12 rounded-2xl shadow-soft text-center">
          <div className="w-16 h-16 bg-[#FAF7F2] rounded-full flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="1.5" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-serif text-xl text-chocolate mb-2">No images yet</h3>
          <p className="text-sm text-espresso/60">Upload beautiful photos of your hampers to display on the homepage.</p>
        </div>
      ) : (
        /* Image Grid */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="aspect-square bg-[#FAF7F2] rounded-xl overflow-hidden relative group border border-beige/30 shadow-sm">
              <img src={img.image_url} alt="Gallery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              
              {/* Delete Overlay */}
              <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <button 
                  onClick={() => handleDelete(img.id, img.image_url)} 
                  className="bg-white text-red-500 text-xs font-semibold px-4 py-2 rounded-full hover:bg-red-50 transition-colors shadow-lg flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}