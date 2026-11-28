import SectionHeading from "../components/SectionHeading";
import { generalEnquiryLink } from "../lib/enquiry";

const sizes = [
  { name: "Petite", price: "₹899+", items: "3–4 curated items, ribbon, personalised card", popular: false },
  { name: "Signature", price: "₹1,899+", items: "5–7 items, premium box, ribbon, dried florals, custom card", popular: true },
  { name: "Luxe", price: "₹3,499+", items: "8–10 luxury items, keepsake box, premium wrapping, handwritten note", popular: false },
];

const options = [
  { num: "01", title: "Choose Your Items", body: "Pick from candles, chocolates, jewellery, crochet flowers, self-care products, and more." },
  { num: "02", title: "Personalise the Card", body: "Add a heartfelt message, names, or a date — hand-lettered for that extra touch." },
  { num: "03", title: "Ribbon & Packaging", body: "Choose ribbon colours and wrapping style to match the occasion and the recipient." },
  { num: "04", title: "Occasion Curation", body: "Tell us the occasion and we'll style the hamper to fit the mood — romantic, elegant, playful." },
];

export default function CustomHampers() {
  return (
    <div className="bg-cream">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center text-center px-4 md:px-6 overflow-hidden">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop" 
          alt="Custom Gift Hamper" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-espresso/60" />
        
        <div className="relative z-10 max-w-2xl mx-auto py-20">
          <p className="text-champagne tracking-[0.4em] text-[10px] md:text-xs mb-4 font-medium uppercase">
            Made For You
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-cream leading-[1.1] mb-6">
            Create Your Dream Gift Box
          </h1>
          <p className="text-cream/90 text-sm md:text-lg leading-relaxed mb-8 max-w-lg mx-auto font-light">
            Every detail considered. Every gift personal. Tell us the occasion and we'll curate something truly memorable.
          </p>
          <a 
            href={generalEnquiryLink("Hi LUNA MIA! I'd like to create a custom hamper.")} 
            className="inline-block bg-champagne text-espresso px-8 py-4 rounded-full text-xs md:text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300 shadow-xl font-medium w-full md:w-auto"
          >
            Start Your Custom Hamper
          </a>
        </div>
      </section>

      {/* HAMPER SIZES */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionHeading eyebrow="CHOOSE YOUR SIZE" title="Hamper Sizes" />
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {sizes.map((s) => (
            <div 
              key={s.name} 
              className={`relative rounded-3xl p-8 text-center transition-all duration-300 ${
                s.popular 
                  ? "bg-chocolate text-cream shadow-2xl scale-105 z-10" 
                  : "bg-white border border-beige/50 shadow-soft hover:shadow-lg"
              }`}
            >
              {s.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-champagne text-espresso text-[10px] tracking-widest uppercase px-4 py-1 rounded-full font-medium shadow-md">
                  Most Popular
                </div>
              )}
              
              <h3 className={`font-serif text-2xl mb-2 ${s.popular ? "text-cream" : "text-chocolate"}`}>
                {s.name}
              </h3>
              <p className={`text-xl font-medium mb-6 ${s.popular ? "text-champagne" : "text-champagne"}`}>
                {s.price}
              </p>
              
              <div className={`w-12 h-px mx-auto mb-6 ${s.popular ? "bg-champagne/30" : "bg-beige"}`}></div>
              
              <p className={`text-sm leading-relaxed ${s.popular ? "text-cream/80" : "text-espresso/70"}`}>
                {s.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT YOU CAN CUSTOMISE */}
      <section className="bg-[#FAF7F2] border-y border-beige/50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionHeading eyebrow="PERSONALISATION" title="What You Can Customise" />
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12">
            {options.map((o) => (
              <div key={o.title} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-champagne/10 text-champagne flex items-center justify-center font-serif text-sm shrink-0 mt-1">
                  {o.num}
                </div>
                <div>
                  <h3 className="font-serif text-lg md:text-xl text-chocolate mb-2">{o.title}</h3>
                  <p className="text-sm text-espresso/70 leading-relaxed">{o.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 py-20 md:py-28 text-center">
        <p className="text-champagne tracking-[0.3em] text-[10px] md:text-xs mb-3 font-medium uppercase">Let's Talk</p>
        <h2 className="font-serif text-3xl md:text-5xl text-chocolate leading-[1.2] mb-6">
          Ready to Create Something Special?
        </h2>
        <p className="text-espresso/70 leading-relaxed text-sm md:text-base font-light mb-10 max-w-xl mx-auto">
          Tell us the occasion, the recipient, and a little about what they love. We'll respond within 24 hours with a curated proposal.
        </p>
        <a 
          href={generalEnquiryLink("Hi LUNA MIA! I'd like to create a custom hamper. Here's what I have in mind:")} 
          className="inline-block bg-chocolate text-cream px-8 py-4 rounded-full text-xs md:text-sm tracking-widest uppercase hover:bg-espresso transition-all duration-300 shadow-lg hover:-translate-y-1 font-medium w-full md:w-auto"
        >
          Email Us to Discuss
        </a>
      </section>

    </div>
  );
}