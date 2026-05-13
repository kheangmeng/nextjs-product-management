export default function ProductCategory() {
  return (
    <div className="bg-background text-on-surface">
{/* <!-- TopNavBar --> */}
<nav className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_20px_40px_rgba(18,18,18,0.04)] h-20">
<div className="flex justify-between items-center px-gutter max-w-screen-2xl mx-auto h-full">
<div className="flex items-center gap-lg">
<span className="font-display-md text-display-md font-bold tracking-tighter text-on-surface">TECHMOBI</span>
<div className="hidden md:flex gap-md">
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Smartphones</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Laptops</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Audio</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Wearables</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Gaming</a>
</div>
</div>
<div className="flex items-center gap-md">
<button className="p-xs hover:bg-surface-variant rounded-full transition-colors">
<span className="material-symbols-outlined text-on-surface">person</span>
</button>
<button className="p-xs hover:bg-surface-variant rounded-full transition-colors relative">
  {/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-primary">shopping_cart</span>
<span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">2</span>
</button>
</div>
</div>
</nav>
<main className="pt-xl mt-lg px-gutter max-w-screen-2xl mx-auto min-h-screen">
{/* <!-- Page Title --> */}
<header className="mb-lg">
<h1 className="font-display-lg text-display-lg text-on-surface">Shopping Bag</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">Review your premium tech selections.</p>
</header>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
{/* <!-- Items List --> */}
<div className="lg:col-span-8 space-y-md">
{/* <!-- Item 1 --> */}
<div className="bg-surface-container-lowest p-md rounded-xl flex flex-col md:flex-row gap-md shadow-[0_20px_40px_rgba(18,18,18,0.04)] border border-white/10 group">
<div className="w-full md:w-48 h-48 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-md">
<img className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" data-alt="A sleek, flagship Nova X-1 smartphone in a polished obsidian finish, floating against a clean, minimalist studio background. The device features a professional camera array and an edge-to-edge glass screen with vibrant electric blue light reflections. The lighting is dramatic and high-contrast, emphasizing the premium industrial design and high-tech craftsmanship of the hardware." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF8CLEUZaLewvrQlr2kS10C-oEUV14f1U6MN_679ccrvcZ8AmbUWBdSMPZRTQuYXQIpWKPlhnI5U-7uqrZ3KsSmaR9ROrg-y60oBemBYKZmJCQNQ-U18NMp-21Ue4TUJ5TNW2_rr49dGG3FPSbLOgKojp8gAuH3n9cQOtpBtKuuJ_wY-FELoP-i8IAnFN3JwthBBnG8AYIoJJQ4o9RtxQ1D8x2HLKorCGJATpSxhkMDCtbXLKSm2TMcDy-PRzMg1Fv798y9tPAprA"/>
</div>
<div className="flex-1 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">Nova X-1 Smartphone</h3>
<p className="font-label-md text-label-md text-outline">Obsidian Black | 512GB</p>
<div className="mt-sm flex gap-xs">
<span className="bg-surface-variant px-sm py-xs rounded-full text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">5G</span>
<span className="bg-surface-variant px-sm py-xs rounded-full text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">OLED</span>
</div>
</div>
<p className="font-headline-md text-headline-md text-on-surface">$1,199.00</p>
</div>
<div className="flex justify-between items-center mt-md">
<div className="flex items-center bg-surface-container-high rounded-lg p-xs">
<button className="w-8 h-8 flex items-center justify-center hover:bg-surface-variant rounded transition-colors">
<span className="material-symbols-outlined text-[18px]">remove</span>
</button>
<span className="w-12 text-center font-bold text-body-md">1</span>
<button className="w-8 h-8 flex items-center justify-center hover:bg-surface-variant rounded transition-colors">
<span className="material-symbols-outlined text-[18px]">add</span>
</button>
</div>
<button className="flex items-center gap-xs text-error font-label-md hover:underline transition-all">
<span className="material-symbols-outlined text-[18px]">delete</span>
                                Remove
                            </button>
</div>
</div>
</div>
{/* <!-- Item 2 --> */}
<div className="bg-surface-container-lowest p-md rounded-xl flex flex-col md:flex-row gap-md shadow-[0_20px_40px_rgba(18,18,18,0.04)] border border-white/10 group">
<div className="w-full md:w-48 h-48 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-md">
<img className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" data-alt="Modern TechMobi wireless noise-canceling earbuds in a matte silver and charcoal finish. The earbuds are presented in their sculptural charging case which glows with a soft electric blue indicator light. The scene is shot with shallow depth of field in a tech-premium minimalist environment, highlighting the precision engineering and luxurious materials of the audio equipment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAv1qNlUfGDGLepFsvAJnIsAdMA0gb11E9UnPR_LukLic5x2mmVGWMX_sdMORzfPSlFS7nf106xL9RDgrkn_oGtitCwsjI2Ukd5fz8xfbjDNMGSbFcyBIAwOrHs7INisReOc1myHu2KTVxNwuEl2SiM858UtsOePr1rHzVolleoR9XnnWFOi2_aDSF8-u0Lr_699WxqowUNoPwrAFEr_RX5ArDiThSy9Q75i7919Q6COn5gAnffTBXjR3kqsgRPXBUOWnAmpq4eg8"/>
</div>
<div className="flex-1 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">TechMobi Earbuds</h3>
<p className="font-label-md text-label-md text-outline">Titanium Silver | ANC Pro</p>
<div className="mt-sm flex gap-xs">
<span className="bg-surface-variant px-sm py-xs rounded-full text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">HI-RES</span>
</div>
</div>
<p className="font-headline-md text-headline-md text-on-surface">$249.00</p>
</div>
<div className="flex justify-between items-center mt-md">
<div className="flex items-center bg-surface-container-high rounded-lg p-xs">
<button className="w-8 h-8 flex items-center justify-center hover:bg-surface-variant rounded transition-colors">
<span className="material-symbols-outlined text-[18px]">remove</span>
</button>
<span className="w-12 text-center font-bold text-body-md">1</span>
<button className="w-8 h-8 flex items-center justify-center hover:bg-surface-variant rounded transition-colors">
<span className="material-symbols-outlined text-[18px]">add</span>
</button>
</div>
<button className="flex items-center gap-xs text-error font-label-md hover:underline transition-all">
<span className="material-symbols-outlined text-[18px]">delete</span>
                                Remove
                            </button>
</div>
</div>
</div>
{/* <!-- Bento Recommendation Grid --> */}
<div className="mt-lg grid grid-cols-2 md:grid-cols-4 gap-md">
<div className="col-span-2 bg-primary/5 p-md rounded-xl border border-primary/10">
<span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-xs">Perfect Pair</span>
<h4 className="font-headline-md text-headline-md text-on-surface mb-md">Nova X Protection Kit</h4>
<button className="bg-primary text-on-primary font-label-md px-md py-sm rounded-lg hover:brightness-110 transition-all">Add for $49.00</button>
</div>
<div className="col-span-1 bg-surface-container-high/50 p-md rounded-xl flex flex-col items-center justify-center text-center">
<span className="material-symbols-outlined text-primary text-[32px] mb-xs">verified</span>
<p className="font-label-sm text-label-sm font-bold text-on-surface">2-Year Warranty</p>
</div>
<div className="col-span-1 bg-surface-container-high/50 p-md rounded-xl flex flex-col items-center justify-center text-center">
<span className="material-symbols-outlined text-primary text-[32px] mb-xs">local_shipping</span>
<p className="font-label-sm text-label-sm font-bold text-on-surface">Fast Delivery</p>
</div>
</div>
</div>
{/* <!-- Summary Sidebar --> */}
<div className="lg:col-span-4">
<div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_20px_40px_rgba(18,18,18,0.06)] border border-white sticky top-24">
<h2 className="font-display-md text-display-md text-on-surface mb-lg">Summary</h2>
<div className="space-y-md mb-xl">
<div className="flex justify-between font-body-md text-body-md">
<span className="text-on-surface-variant">Subtotal</span>
<span className="text-on-surface font-semibold">$1,448.00</span>
</div>
<div className="flex justify-between font-body-md text-body-md">
<span className="text-on-surface-variant">Estimated Shipping</span>
<span className="text-on-surface font-semibold">FREE</span>
</div>
<div className="flex justify-between font-body-md text-body-md">
<span className="text-on-surface-variant">Tax (Calculated)</span>
<span className="text-on-surface font-semibold">$115.84</span>
</div>
<div className="pt-md border-t border-surface-variant flex justify-between">
<span className="font-headline-lg text-headline-lg text-on-surface">Total</span>
<span className="font-headline-lg text-headline-lg text-primary">$1,563.84</span>
</div>
</div>
{/* <!-- Promo Code --> */}
<div className="mb-lg">
<label className="font-label-sm text-label-sm text-outline mb-xs block">PROMO CODE</label>
<div className="flex gap-xs">
<input className="flex-1 bg-surface-container-low border-none rounded-lg font-body-md px-md focus:ring-1 focus:ring-primary" placeholder="Enter code" type="text"/>
<button className="bg-inverse-surface text-on-primary font-label-md px-md py-sm rounded-lg hover:opacity-90 transition-opacity">Apply</button>
</div>
</div>
<button className="bg-primary text-on-primary rounded-lg font-headline-md shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-100 max-w-[280px] mx-auto block py-md px-lg">
                        Proceed to Checkout
                    </button>
<div className="mt-lg flex items-center justify-center gap-md grayscale opacity-40">
<span className="material-symbols-outlined">payments</span>
<span className="material-symbols-outlined">credit_card</span>
<span className="material-symbols-outlined">account_balance_wallet</span>
</div>
</div>
</div>
</div>
</main>
{/* <!-- Footer --> */}
<footer className="w-full py-xl mt-xl bg-inverse-surface">
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-md px-gutter max-w-screen-2xl mx-auto">
<div className="col-span-2">
<span className="font-display-md text-display-md text-on-primary block mb-md">TECHMOBI</span>
<p className="font-label-md text-label-md text-tertiary-fixed-dim leading-relaxed">
                    Engineering the future of personal technology with precision and uncompromising standards.
                </p>
</div>
<div className="flex flex-col gap-sm">
<h4 className="font-label-md text-label-md text-on-primary font-bold">Company</h4>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">About Us</a>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">Store Locator</a>
</div>
<div className="flex flex-col gap-sm">
<h4 className="font-label-md text-label-md text-on-primary font-bold">Support</h4>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">Support Center</a>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">Track Order</a>
</div>
<div className="flex flex-col gap-sm">
<h4 className="font-label-md text-label-md text-on-primary font-bold">Legal</h4>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">Terms of Service</a>
<a className="font-label-md text-label-md text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors" href="#">Privacy Policy</a>
</div>
</div>
<div className="max-w-screen-2xl mx-auto px-gutter mt-lg pt-md border-t border-outline/20">
<p className="font-label-md text-label-md text-tertiary-fixed-dim opacity-80">© 2024 TECHMOBI. Precision Engineered.</p>
</div>
</footer>
</div>
  )
}
