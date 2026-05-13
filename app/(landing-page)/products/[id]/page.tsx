export default function Detail() {
  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden">
{/* <!-- TopNavBar --> */}
<nav className="fixed top-0 w-full z-50 bg-white/85 dark:bg-inverse-surface/85 backdrop-blur-xl border-b border-outline/10 shadow-sm">
<div className="flex justify-between items-center px-margin h-20 max-w-[1440px] mx-auto">
<div className="font-display-md text-display-md text-primary dark:text-inverse-primary tracking-tighter">Nova Pro Max</div>
<div className="hidden md:flex items-center gap-lg">
<a className="font-body-md text-body-md text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors duration-300" href="#">Models</a>
<a className="font-body-md text-body-md text-primary dark:text-inverse-primary font-bold relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full" href="#">Specs</a>
<a className="font-body-md text-body-md text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors duration-300" href="#">Reviews</a>
<a className="font-body-md text-body-md text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors duration-300" href="#">Support</a>
</div>
<div className="flex items-center gap-md">
<button className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md Active:scale-95 transition-transform">Buy Now</button>
</div>
</div>
</nav>
<main className="pt-20">
{/* <!-- Hero Section & Configuration --> */}
<section className="max-w-[1440px] mx-auto px-margin py-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
{/* <!-- Left: Hero Image Area --> */}
<div className="lg:col-span-7 flex justify-center items-center bg-surface-container-low rounded-xl p-xl relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent"></div>
<img alt="Nova X-1 charcoal black" className="w-full max-w-[500px] h-auto object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105" data-alt="A cinematic, high-end product photograph of the Nova X-1 smartphone in a sophisticated charcoal black finish. The device is positioned at an angle, catching professional studio lighting that emphasizes its sleek edges and premium matte texture. Set against a minimalist, bright grey background with subtle glassmorphism reflections, the mood is innovative and prestigious, reflecting a high-tech premium aesthetic with vibrant blue light accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR2NH-D575rjqWZ2h4t0vIGNMN_WPL1G-qHcMmBWszV2nwjlwWI9jYpQecZH6pGe9flX40x2xr9ZbJmDrcPaTChCG2oK-YL-jHjFjnLVX3BdwReXpSnqttRrsMIfbfr9ZuiXgeYdKN1iOjsRxyrKVXvh-vwcSki2JrRnpZuW6sXaQah0ZVRd6y0UtA7Zbp3do0b2VFGZn_hb-8btNZ2PU6Wm9JaZLlwRP2h8C0qpon3BoHVnH0wITEBhlb1TGXljiYY-lZ9EowD9M"/>
</div>
{/* <!-- Right: Configurator --> */}
<div className="lg:col-span-5 space-y-lg">
<div className="space-y-sm">
<span className="inline-block px-sm py-xs bg-primary-container/10 text-primary rounded-full font-label-sm text-label-sm tracking-widest uppercase">Next-Gen Arrival</span>
<h1 className="font-display-lg text-display-lg text-on-surface tracking-tight">Nova X-1</h1>
<p className="font-body-lg text-body-lg text-secondary">Redefining the boundary between hardware and high art. The future is here, rendered in charcoal.</p>
</div>
{/* <!-- Price --> */}
<div className="pb-md border-b border-outline-variant/30">
<p className="font-label-md text-label-md text-secondary">Starting at</p>
<p className="font-display-md text-display-md text-on-surface">$1,199.00</p>
</div>
{/* <!-- Color Selection --> */}
<div className="space-y-sm">
<h3 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Choose Finish</h3>
<div className="flex gap-md">
<button className="w-12 h-12 rounded-full bg-[#1c1c1e] border-2 border-primary ring-2 ring-primary/20 transition-all"></button>
<button className="w-12 h-12 rounded-full bg-[#d2d2d7] border-2 border-transparent hover:border-outline-variant transition-all"></button>
<button className="w-12 h-12 rounded-full bg-[#004a82] border-2 border-transparent hover:border-outline-variant transition-all"></button>
</div>
</div>
{/* <!-- Storage Selection --> */}
<div className="space-y-sm">
<h3 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Storage Capacity</h3>
<div className="grid grid-cols-3 gap-sm">
<button className="p-md rounded-xl border-2 border-outline-variant text-center hover:border-primary transition-colors">
<span className="block font-headline-md text-headline-md">128GB</span>
<span className="text-label-sm text-secondary">Standard</span>
</button>
<button className="p-md rounded-xl border-2 border-primary bg-primary/5 text-center transition-colors">
<span className="block font-headline-md text-headline-md">256GB</span>
<span className="text-label-sm text-primary">Popular</span>
</button>
<button className="p-md rounded-xl border-2 border-outline-variant text-center hover:border-primary transition-colors">
<span className="block font-headline-md text-headline-md">512GB</span>
<span className="text-label-sm text-secondary">Pro</span>
</button>
</div>
</div>
{/* <!-- CTA Buttons --> */}
<div className="pt-md space-y-sm">
<button className="w-full py-md bg-primary text-on-primary rounded-xl font-headline-md text-headline-md shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98]">
                        Add to Cart
                    </button>
<button className="w-full py-md bg-transparent border-2 border-inverse-surface text-inverse-surface rounded-xl font-headline-md text-headline-md hover:bg-inverse-surface hover:text-on-primary transition-all active:scale-[0.98]">
                        Trade-in &amp; Save
                    </button>
</div>
</div>
</section>
{/* <!-- Technical Specifications Section --> */}
<section className="bg-surface-container-highest py-xl">
<div className="max-w-[1440px] mx-auto px-margin">
<div className="mb-lg text-center lg:text-left">
<h2 className="font-display-md text-display-md text-on-surface">Technical Specifications</h2>
<p className="font-body-md text-body-md text-secondary mt-sm">Precision engineering in every single millimeter.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
{/* <!-- Display --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10">
<span className="material-symbols-outlined text-primary text-3xl mb-md">smartphone</span>
<h4 className="font-headline-md text-headline-md mb-sm">Display</h4>
<ul className="space-y-xs text-secondary font-label-md">
<li>6.7" OLED Super Retina</li>
<li>120Hz ProMotion Tech</li>
<li>2000 nits Peak Brightness</li>
</ul>
</div>
{/* <!-- Processor --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10">
<span className="material-symbols-outlined text-primary text-3xl mb-md">memory</span>
<h4 className="font-headline-md text-headline-md mb-sm">Processor</h4>
<ul className="space-y-xs text-secondary font-label-md">
<li>Quantum A18 Bionic Chip</li>
<li>6-Core CPU, 5-Core GPU</li>
<li>16-Core Neural Engine</li>
</ul>
</div>
{/* <!-- Camera --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10">
<span className="material-symbols-outlined text-primary text-3xl mb-md">photo_camera</span>
<h4 className="font-headline-md text-headline-md mb-sm">Camera</h4>
<ul className="space-y-xs text-secondary font-label-md">
<li>48MP Main Sensor</li>
<li>12MP Ultra-Wide</li>
<li>3x Optical Zoom Range</li>
</ul>
</div>
{/* <!-- Battery --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10">
<span className="material-symbols-outlined text-primary text-3xl mb-md">battery_charging_full</span>
<h4 className="font-headline-md text-headline-md mb-sm">Battery</h4>
<ul className="space-y-xs text-secondary font-label-md">
<li>Up to 26 hours video</li>
<li>MagSafe Fast Charge</li>
<li>Intelligent Power Management</li>
</ul>
</div>
</div>
</div>
</section>
{/* <!-- Product Hero Detail --> */}
<section className="max-w-[1440px] mx-auto px-margin py-xl">
<div className="relative rounded-3xl overflow-hidden aspect-[21/9]">
<img alt="Interior shot of Nova X-1 engineering" className="w-full h-full object-cover" data-alt="A detailed, macro-style visualization of the internal components of a high-tech smartphone. The scene features glowing electric blue circuit traces and high-precision titanium structural elements. The lighting is low-key and dramatic, emphasizing the intricate micro-engineering and premium materials. The overall aesthetic is dark, sleek, and represents the pinnacle of modern hardware design and innovation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3CwSsWW5K0SPyn0i78yAgEc7XCxgkmpupYsfuKBqBhe9CyFgTQZaySJ6Fv5LR04Nw8jg0l1DayOjqdfivpQefn5Mli4svzZpzcFWYuyzV0nS9xBcEzukR6TFI9AMag7QTDp_vqfmurSRAiXnwGD_ov919WZz11X1b7GQmrIM-AVle8MIKWpjzwlToBV7V3k1_TTWi6eJSylSzmfHknRZX8WERsWgscYLohXxWhrUALkn8u36NtBo8wGSWMZZYzVUg2u_-K7_unYQ"/>
<div className="absolute inset-0 bg-gradient-to-r from-on-background/80 to-transparent flex items-center p-xl">
<div className="max-w-md text-on-primary">
<h2 className="font-display-md text-display-md mb-md leading-tight">Crafted from Aerospace Grade Titanium.</h2>
<p className="font-body-lg text-body-lg opacity-80 mb-lg">Lightweight. Durable. Singular in its pursuit of perfection.</p>
<button className="flex items-center gap-base font-label-md text-label-md group">
                            Explore Engineering
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
</div>
</section>
</main>
{/* <!-- Footer --> */}
<section className="bg-surface-container py-xl">
<div className="max-w-[1440px] mx-auto px-margin">
{/* <!-- Header --> */}
<div className="mb-lg text-center">
<h2 className="font-display-md text-display-md text-on-surface">What Our Community Says</h2>
<p className="font-body-md text-body-md text-secondary mt-sm">Real experiences from Nova X-1 owners.</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* <!-- Rating Summary Card --> */}
<div className="lg:col-span-4">
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10 flex flex-col items-center justify-center text-center h-full">
<div className="text-display-lg font-display-lg text-primary">4.9</div>
<div className="flex gap-xs my-sm text-primary">
<span className="material-symbols-outlined fill-1">star</span>
<span className="material-symbols-outlined fill-1">star</span>
<span className="material-symbols-outlined fill-1">star</span>
<span className="material-symbols-outlined fill-1">star</span>
<span className="material-symbols-outlined fill-1">star_half</span>
</div>
<p className="font-headline-md text-headline-md text-on-surface">Based on 1,240+ reviews</p>
<p className="font-label-md text-label-md text-secondary mt-base">98% of customers recommend the Nova X-1</p>
</div>
</div>
{/* <!-- Reviews Grid --> */}
<div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
{/* <!-- Review 1 --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10 flex flex-col h-full">
<div className="flex justify-between items-start mb-md">
<div className="flex gap-xs text-primary">
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
</div>
<span className="bg-primary-container/10 text-primary px-sm py-xs rounded-full font-label-sm text-label-sm flex items-center gap-xs">
<span className="material-symbols-outlined text-sm">verified</span> Verified
            </span>
</div>
<h4 className="font-headline-md text-headline-md mb-sm">Absolute Game Changer</h4>
<p className="font-body-md text-secondary flex-grow">The speed and the display are unlike anything else. Moving from my old phone to the Nova X-1 felt like jumping into the future.</p>
<p className="font-label-md text-on-surface mt-md font-bold">Marcus V.</p>
</div>
{/* <!-- Review 2 --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10 flex flex-col h-full">
<div className="flex justify-between items-start mb-md">
<div className="flex gap-xs text-primary">
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
</div>
<span className="bg-primary-container/10 text-primary px-sm py-xs rounded-full font-label-sm text-label-sm flex items-center gap-xs">
<span className="material-symbols-outlined text-sm">verified</span> Verified
            </span>
</div>
<h4 className="font-headline-md text-headline-md mb-sm">The best screen ever</h4>
<p className="font-body-md text-secondary flex-grow">The OLED panel is stunning. HDR content looks incredible and the 120Hz smoothness is addictive. Highly recommended.</p>
<p className="font-label-md text-on-surface mt-md font-bold">Elena S.</p>
</div>
{/* <!-- Review 3 --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10 flex flex-col h-full">
<div className="flex justify-between items-start mb-md">
<div className="flex gap-xs text-primary">
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
</div>
<span className="bg-primary-container/10 text-primary px-sm py-xs rounded-full font-label-sm text-label-sm flex items-center gap-xs">
<span className="material-symbols-outlined text-sm">verified</span> Verified
            </span>
</div>
<h4 className="font-headline-md text-headline-md mb-sm">Premium Build Quality</h4>
<p className="font-body-md text-secondary flex-grow">You can feel the titanium difference immediately. It's light but feels incredibly solid. The charcoal finish is beautiful.</p>
<p className="font-label-md text-on-surface mt-md font-bold">David L.</p>
</div>
{/* <!-- Review 4 --> */}
<div className="glass-card p-lg rounded-xl shadow-sm border border-outline/10 flex flex-col h-full">
<div className="flex justify-between items-start mb-md">
<div className="flex gap-xs text-primary">
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
<span className="material-symbols-outlined text-[18px] fill-1">star</span>
</div>
<span className="bg-primary-container/10 text-primary px-sm py-xs rounded-full font-label-sm text-label-sm flex items-center gap-xs">
<span className="material-symbols-outlined text-sm">verified</span> Verified
            </span>
</div>
<h4 className="font-headline-md text-headline-md mb-sm">Camera is Top Notch</h4>
<p className="font-body-md text-secondary flex-grow">The 48MP main sensor captures so much detail even in low light. It's replaced my professional mirrorless for daily use.</p>
<p className="font-label-md text-on-surface mt-md font-bold">Sarah J.</p>
</div>
</div>
</div>
</div>
</section><footer className="w-full py-xl bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant dark:border-outline">
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin max-w-[1440px] mx-auto">
<div className="space-y-md">
<div className="font-display-md text-display-md text-on-surface dark:text-inverse-on-surface">Nova Pro Max</div>
<p className="font-body-md text-body-md text-secondary">The future of technology, meticulously crafted for the present.</p>
</div>
<div className="space-y-sm flex flex-col">
<h5 className="font-label-md text-label-md text-on-surface uppercase mb-base">Shop</h5>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Models</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Accessories</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Services</a>
</div>
<div className="space-y-sm flex flex-col">
<h5 className="font-label-md text-label-md text-on-surface uppercase mb-base">Support</h5>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Contact Us</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Documentation</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Warranty</a>
</div>
<div className="space-y-sm flex flex-col">
<h5 className="font-label-md text-label-md text-on-surface uppercase mb-base">Company</h5>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Terms of Service</a>
<a className="font-label-md text-label-md text-on-surface-variant dark:text-on-secondary-container hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Sustainability</a>
</div>
</div>
<div className="mt-xl pt-lg border-t border-outline-variant/30 text-center">
<p className="font-label-md text-label-md text-secondary">© 2024 TechPremium Inc. All rights reserved.</p>
</div>
</footer>
</div>
  )
}
