import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Analytics() {
  const [stats, setStats] = useState({ totalViews: 0, totalClicks: 0 });
  const [topProducts, setTopProducts] = useState([]);
  const [recentVisits, setRecentVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      setLoading(true);
      
      // 1. Total Page Views
      const { count: views } = await supabase.from("analytics").select("*", { count: 'exact', head: true }).eq("event_type", "page_view");
      
      // 2. Total Product Clicks
      const { count: clicks } = await supabase.from("analytics").select("*", { count: 'exact', head: true }).eq("event_type", "product_click");

      // 3. Top Clicked Products
      const { data: clicksData } = await supabase.from("analytics").select("product_name").eq("event_type", "product_click");
      
      const productCounts = {};
      clicksData?.forEach(item => {
        if (item.product_name) {
          productCounts[item.product_name] = (productCounts[item.product_name] || 0) + 1;
        }
      });
      
      const sortedProducts = Object.entries(productCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // 4. Recent Activity
      const { data: recent } = await supabase.from("analytics").select("*").order("created_at", { ascending: false }).limit(10);

      setStats({ totalViews: views || 0, totalClicks: clicks || 0 });
      setTopProducts(sortedProducts);
      setRecentVisits(recent || []);
      setLoading(false);
    }
    fetchAnalytics();
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      <div className="border-b border-beige pb-6">
        <h1 className="font-serif text-3xl text-chocolate mb-1">Live Analytics</h1>
        <p className="text-espresso/60 text-sm">See how many people are visiting your store and what they love.</p>
      </div>

      {loading ? (
        <p className="text-champagne font-serif animate-pulse text-center py-10">Loading analytics...</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/50">
              <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider mb-2">Total Page Views</p>
              <p className="font-serif text-4xl text-chocolate">{stats.totalViews}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/50">
              <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider mb-2">Total Product Clicks</p>
              <p className="font-serif text-4xl text-chocolate">{stats.totalClicks}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-beige/50">
              <h2 className="font-serif text-xl text-chocolate mb-4">Most Clicked Products</h2>
              {topProducts.length === 0 ? (
                <p className="text-espresso/50 text-sm">No product clicks yet.</p>
              ) : (
                <div className="space-y-4">
                  {topProducts.map((p, i) => (
                    <div key={p.name} className="flex items-center justify-between border-b border-beige/50 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-champagne/10 text-champagne flex items-center justify-center text-xs font-bold">{i + 1}</span>
                        <p className="text-sm font-medium text-chocolate truncate max-w-[200px]">{p.name}</p>
                      </div>
                      <span className="text-sm font-medium text-espresso/60">{p.count} clicks</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-beige/50">
              <h2 className="font-serif text-xl text-chocolate mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {recentVisits.map((v) => (
                  <div key={v.id} className="flex items-start gap-3 text-sm border-b border-beige/50 pb-3 last:border-0 last:pb-0">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${v.event_type === 'page_view' ? 'bg-champagne' : 'bg-green-500'}`} />
                    <div>
                      <p className="text-chocolate font-medium">
                        {v.event_type === 'page_view' ? `Visited ${v.page_path}` : `Clicked "${v.product_name}"`}
                      </p>
                      <p className="text-xs text-espresso/50">
                        {new Date(v.created_at).toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}