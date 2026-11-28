import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErr("");
    
    const { error } = await signIn(email, password);
    
    setLoading(false);
    if (error) {
      setErr(error.message);
    } else {
      navigate("/admin");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] p-6 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-chocolate/5 rounded-b-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-champagne/10 rounded-full blur-3xl pointer-events-none"></div>

      <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-beige/50 w-full max-w-md relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-chocolate tracking-[0.2em] uppercase">LUNA MIA</h1>
          <div className="w-12 h-px bg-champagne mx-auto my-4"></div>
          <p className="text-[10px] text-espresso/50 tracking-[0.2em] uppercase">Admin Portal</p>
        </div>
        
        {/* Error Message */}
        {err && (
          <div className="bg-red-50 border border-red-100 text-red-600 text-xs px-4 py-3 rounded-xl mb-6 text-center flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {err}
          </div>
        )}
        
        {/* Inputs */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Email Address</label>
            <input 
              type="email" 
              placeholder="admin@lunamia.in" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
              className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-chocolate mb-2 uppercase tracking-wider">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
              className="w-full bg-[#FAF7F2] border border-transparent rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-champagne focus:bg-white transition-colors" 
            />
          </div>
        </div>
        
        {/* Button */}
        <button 
          disabled={loading} 
          className="w-full bg-chocolate text-cream rounded-xl py-4 text-xs tracking-widest uppercase hover:bg-espresso transition-colors disabled:opacity-50 shadow-lg font-medium mt-8"
        >
          {loading ? "Authenticating..." : "Sign In"}
        </button>

        <p className="text-center text-[10px] text-espresso/40 mt-6">
          Secure access for LUNA MIA administrators only.
        </p>

      </form>
    </div>
  );
}