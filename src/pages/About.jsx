import SectionHeading from "../components/SectionHeading";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="bg-cream min-h-screen">
      
      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-12 text-center">
        <p className="text-champagne tracking-[0.4em] text-[10px] md:text-xs mb-4 font-medium uppercase">Our Story</p>
        <h1 className="font-serif text-4xl md:text-6xl text-chocolate leading-[1.2]">A Little Luxury in Every Gift</h1>
        <div className="w-16 h-px bg-champagne mx-auto my-8"></div>
      </section>

      {/* EDITORIAL IMAGE + TEXT */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-20 md:pb-28">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">
          
          {/* Arch Image */}
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop" 
              alt="Luna Mia Hampers" 
              className="w-full rounded-t-full rounded-b-2xl object-cover aspect-[4/5] shadow-2xl"
            />
          </div>

          {/* Story Text */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="font-serif text-3xl md:text-4xl text-chocolate mb-6">Born from a love of beautiful things</h2>
            <p className="text-espresso/70 leading-relaxed text-sm md:text-base font-light mb-4">
              LUNA MIA is a premium gifting brand based in Goa, India. We curate beautifully designed gift hampers for birthdays, anniversaries, celebrations, and all the little moments that deserve something special.
            </p>
            <p className="text-espresso/70 leading-relaxed text-sm md:text-base font-light mb-8">
              We believe that the art of gifting shouldn't be rushed. It should be an experience — from the moment the box arrives, to the way the ribbon unties, to the smile on the recipient's face.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3">
               <span className="text-champagne text-lg">✦</span>
               <span className="font-serif italic text-chocolate text-lg">A thoughtful gesture, beautifully wrapped.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-[#FAF7F2] border-y border-beige/50 py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionHeading eyebrow="OUR PHILOSOPHY" title="What We Stand For" />
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-12">
            
            {/* Value 1 */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-champagne/10 rounded-full flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="1.5" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-chocolate mb-3">Thoughtfully Curated</h3>
              <p className="text-sm text-espresso/60 leading-relaxed">Every item is handpicked — no filler, only things we'd love to receive ourselves.</p>
            </div>

            {/* Value 2 */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-champagne/10 rounded-full flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="1.5" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7h-9m9 0a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2m10 0V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2m4 0v10m-4-10v10" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-chocolate mb-3">Beautifully Packaged</h3>
              <p className="text-sm text-espresso/60 leading-relaxed">Luxury boxes, tissue paper, ribbon — the unboxing is as special as the gift.</p>
            </div>

            {/* Value 3 */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-champagne/10 rounded-full flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="1.5" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-chocolate mb-3">Personally Made</h3>
              <p className="text-sm text-espresso/60 leading-relaxed">Each hamper is assembled by hand, with a handwritten card if you'd like one.</p>
            </div>

          </div>
        </div>
      </section>

      {/* PROMISE CTA */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 py-20 md:py-28 text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-chocolate mb-6">Every Gift Tells a Story</h2>
        <p className="text-espresso/70 leading-relaxed text-sm md:text-base font-light mb-10">
          We believe gifting should feel personal — not transactional. Whether it's a small thank-you or a grand celebration, we put the same care into every order.
        </p>
        <Link to="/shop" className="btn-primary inline-block w-full md:w-auto px-10 py-4 shadow-xl hover:-translate-y-1 transition-transform">
          Explore Our Hampers
        </Link>
      </section>

    </div>
  );
}