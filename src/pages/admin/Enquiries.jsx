import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchEnquiries() {
    setLoading(true);
    const { data } = await supabase.from("enquiries").select("*").order("created_at", { ascending: false });
    setEnquiries(data || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchEnquiries();
  }, []);

  async function updateStatus(id, newStatus) {
    // Optimistic UI update (makes it feel instant)
    setEnquiries((prev) => 
      prev.map((e) => e.id === id ? { ...e, status: newStatus } : e)
    );
    await supabase.from("enquiries").update({ status: newStatus }).eq("id", id);
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <div className="border-b border-beige pb-6">
        <h1 className="font-serif text-3xl text-chocolate mb-1">Enquiries Inbox</h1>
        <p className="text-espresso/60 text-sm">Messages from customers and the contact form.</p>
      </div>

      {loading ? (
        <div className="text-center py-10">
          <p className="text-champagne font-serif animate-pulse">Loading inbox...</p>
        </div>
      ) : enquiries.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-soft text-center border border-beige/50">
          <div className="w-16 h-16 bg-[#FAF7F2] rounded-full flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="1.5" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-serif text-xl text-chocolate mb-2">Your Inbox is Empty</h3>
          <p className="text-sm text-espresso/60">New customer messages will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((e) => {
            // Determine border color based on status
            let borderColor = "border-l-4 border-l-champagne"; // New (Default)
            if (e.status === "replied") borderColor = "border-l-4 border-l-green-500";
            if (e.status === "closed") borderColor = "border-l-4 border-l-espresso/20";

            return (
              <div key={e.id} className={`bg-white rounded-r-2xl rounded-l-md p-5 md:p-6 shadow-sm border-y border-r border-beige/30 ${borderColor}`}>
                
                <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-4">
                  <div>
                    <h3 className="font-serif text-lg text-chocolate">{e.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-espresso/40">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href={`mailto:${e.contact}`} className="text-sm text-espresso/60 hover:text-chocolate underline decoration-espresso/20 underline-offset-2 transition-colors">
                        {e.contact}
                      </a>
                      <span className="text-espresso/30 text-xs px-1">&bull;</span>
                      <span className="text-xs text-espresso/50">
                        {new Date(e.created_at).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                  
                  {/* Status Dropdown */}
                  <select 
                    value={e.status} 
                    onChange={(ev) => updateStatus(e.id, ev.target.value)}
                    className={`text-xs px-3 py-1.5 rounded-full border focus:outline-none cursor-pointer font-medium transition-colors ${
                      e.status === 'new' ? 'bg-rose/10 text-rose-700 border-rose/30' : 
                      e.status === 'replied' ? 'bg-green-50 text-green-700 border-green-200' : 
                      'bg-gray-50 text-gray-600 border-gray-200'
                    }`}
                  >
                    <option value="new">New Enquiry</option>
                    <option value="replied">Replied</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="bg-[#FAF7F2] p-4 rounded-xl text-espresso/80 text-sm leading-relaxed whitespace-pre-wrap">
                  {e.message}
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}