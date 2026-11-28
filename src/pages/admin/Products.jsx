import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function fetchProducts() {
    setLoading(true);
    const { data } = await supabase
      .from("products")
      .select("*, product_images(image_url), categories(name)")
      .order("created_at", { ascending: false });
    setProducts(data || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Quick toggle for availability without opening the full edit form
  async function toggleAvailability(id, currentStatus) {
    // Optimistic UI update
    setProducts(products.map(p => p.id === id ? { ...p, available: !currentStatus } : p));
    await supabase.from("products").update({ available: !currentStatus }).eq("id", id);
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this product? This cannot be undone.")) return;
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  }

  // Filter products based on search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl text-chocolate mb-1">Products</h1>
          <p className="text-espresso/60 text-sm">Manage your gift hamper catalogue.</p>
        </div>
        <Link 
          to="/admin/products/new" 
          className="bg-chocolate text-cream px-6 py-3 rounded-xl text-xs tracking-widest uppercase hover:bg-espresso transition-colors shadow-md font-medium w-full md:w-auto text-center"
        >
          + Add New Product
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="2" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-beige/50 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-champagne transition-colors"
        />
      </div>

      {loading ? (
        <div className="text-center py-10">
          <p className="text-champagne font-serif animate-pulse">Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-soft border border-beige/50 text-center">
          <p className="text-espresso/60 mb-4">{search ? "No products match your search." : "No products yet."}</p>
          {!search && <Link to="/admin/products/new" className="text-chocolate underline underline-offset-4 text-sm">Add your first product</Link>}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-soft border border-beige/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#FAF7F2] text-espresso/50 text-[10px] tracking-widest uppercase border-b border-beige/50">
                  <th className="p-4 font-semibold">Product</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold text-center">Availability</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige/30">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF7F2]/50 transition-colors group">
                    
                    {/* Image & Name */}
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-beige overflow-hidden flex-shrink-0 border border-beige/50">
                          {p.product_images?.[0] ? (
                            <img src={p.product_images[0].image_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[8px] text-espresso/30">No Img</div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-chocolate text-sm">{p.name}</p>
                          {p.is_featured && (
                            <span className="text-[9px] bg-champagne/20 text-chocolate px-1.5 py-0.5 rounded-sm mt-1 inline-block font-semibold tracking-wider">FEATURED</span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4 text-sm text-espresso/70">
                      {p.categories?.name || "—"}
                    </td>

                    {/* Price */}
                    <td className="p-4 text-sm font-medium text-chocolate">
                      ₹{Number(p.price).toLocaleString("en-IN")}
                    </td>

                    {/* Availability Toggle */}
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => toggleAvailability(p.id, p.available)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${p.available ? 'bg-green-500' : 'bg-gray-300'}`}
                        title="Toggle Availability"
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${p.available ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                      <div className="text-[10px] mt-1 font-medium text-espresso/50 uppercase tracking-wider">
                        {p.available ? "Available" : "Sold Out"}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link 
                          to={`/admin/products/edit/${p.id}`} 
                          className="p-2 text-champagne hover:text-chocolate hover:bg-champagne/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button 
                          onClick={() => handleDelete(p.id)} 
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}