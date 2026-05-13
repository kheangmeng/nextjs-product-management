export default function SecureCheckout() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
{/* <!-- Top Navigation Bar (Shared Component Strategy) --> */}
<header className="fixed top-0 w-full z-50 bg-surface/85 dark:bg-inverse-surface/85 backdrop-blur-xl shadow-[0_20px_40px_rgba(18,18,18,0.04)]">
<div className="flex justify-between items-center px-gutter max-w-screen-2xl mx-auto h-20">
<div className="font-display-md text-display-md font-bold tracking-tighter text-on-surface">TECHMOBI</div>
<nav className="hidden md:flex items-center gap-md font-body-md text-body-md">
<a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Smartphones</a>
<a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Laptops</a>
<a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Audio</a>
<a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Wearables</a>
<a className="text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Gaming</a>
</nav>
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-primary scale-105 transition-transform duration-200 cursor-pointer">person</span>
<span className="material-symbols-outlined text-primary scale-105 transition-transform duration-200 cursor-pointer">shopping_cart</span>
</div>
</div>
</header>
<main className="pt-32 pb-xl px-gutter max-w-screen-2xl mx-auto">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
{/* <!-- Left Column: Checkout Journey --> */}
<div className="lg:col-span-8 space-y-lg">
{/* <!-- Stepper --> */}
<div className="flex items-center justify-between max-w-2xl mx-auto mb-xl">
<div className="flex flex-col items-center gap-xs">
<div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
<span className="material-symbols-outlined text-[20px]">check</span>
</div>
<span className="font-label-md text-label-md text-primary">Shipping</span>
</div>
<div className="flex-1 h-[2px] bg-primary mx-sm mb-6"></div>
<div className="flex flex-col items-center gap-xs">
<div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
<span className="material-symbols-outlined text-[20px]">check</span>
</div>
<span className="font-label-md text-label-md text-primary">Delivery</span>
</div>
<div className="flex-1 h-[2px] bg-primary-container/20 mx-sm mb-6"></div>
<div className="flex flex-col items-center gap-xs">
<div className="w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center font-bold">3</div>
<span className="font-label-md text-label-md text-primary">Payment</span>
</div>
</div>
{/* <!-- Payment Form Section --> */}
<div className="glass-panel bg-surface-container-lowest p-lg rounded-xl shadow-[0_20px_40px_rgba(18,18,18,0.04)]">
<div className="flex items-center justify-between mb-lg">
<h1 className="font-headline-lg text-headline-lg">Payment Method</h1>
<div className="flex gap-sm items-center">
  {/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-primary">verified_user</span>
<span className="font-label-sm text-label-sm text-outline">SSL SECURE</span>
</div>
</div>
{/* <!-- Payment Options --> */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-lg">
<button className="flex items-center justify-between p-md border-2 border-primary bg-primary-container/5 rounded-lg text-left transition-all">
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-primary">credit_card</span>
<span className="font-headline-md text-headline-md">Credit Card</span>
</div>
<div className="w-5 h-5 rounded-full border-4 border-primary"></div>
</button>
<button className="flex items-center justify-between p-md border-2 border-surface-variant hover:border-outline-variant rounded-lg text-left transition-all">
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-on-surface-variant">account_balance_wallet</span>
<span className="font-headline-md text-headline-md text-on-surface-variant">Digital Wallet</span>
</div>
<div className="w-5 h-5 rounded-full border-2 border-surface-variant"></div>
</button>
</div>
{/* <!-- Card Details --> */}
<form className="space-y-md">
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Cardholder Name</label>
<input className="w-full p-md bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg transition-all outline-none text-body-md font-body-md" placeholder="Johnathan Doe" type="text"/>
</div>
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Card Number</label>
<div className="relative">
<input className="w-full p-md bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg transition-all outline-none text-body-md font-body-md" placeholder="0000 0000 0000 0000" type="text"/>
<div className="absolute right-md top-1/2 -translate-y-1/2 flex gap-xs">
<span className="material-symbols-outlined text-outline">credit_card</span>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-md">
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Expiry Date</label>
<input className="w-full p-md bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg transition-all outline-none text-body-md font-body-md" placeholder="MM / YY" type="text"/>
</div>
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">CVV</label>
<div className="relative">
<input className="w-full p-md bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg transition-all outline-none text-body-md font-body-md" placeholder="***" type="password"/>
<span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-outline cursor-help">info</span>
</div>
</div>
</div>
<div className="flex items-center gap-sm pt-sm">
<input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary" id="save-card" type="checkbox"/>
<label className="font-body-md text-body-md text-on-surface-variant" htmlFor="save-card">Save card details for future precision purchases</label>
</div>
</form>
{/* <!-- Trust Badges --> */}
<div className="mt-xl pt-lg border-t border-surface-variant flex flex-wrap items-center justify-center gap-lg">
<div className="flex items-center gap-xs grayscale opacity-60">
<span className="material-symbols-outlined text-on-surface">lock</span>
<span className="font-label-sm text-label-sm font-bold">256-BIT AES</span>
</div>
<div className="flex items-center gap-xs grayscale opacity-60">
<span className="material-symbols-outlined text-on-surface">shield</span>
<span className="font-label-sm text-label-sm font-bold">PCI COMPLIANT</span>
</div>
<div className="flex items-center gap-xs grayscale opacity-60">
<span className="material-symbols-outlined text-on-surface">verified</span>
<span className="font-label-sm text-label-sm font-bold">TRUSTED TECH</span>
</div>
</div>
</div>
<div className="flex justify-between items-center px-sm">
<button className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">arrow_back</span>
<span className="font-label-md text-label-md">Return to Delivery</span>
</button>
<button className="bg-primary text-on-primary px-xl py-md rounded-lg font-headline-md text-headline-md hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                        Complete Purchase
                    </button>
</div>
</div>
{/* <!-- Right Column: Order Summary --> */}
<div className="lg:col-span-4">
<div className="sticky top-32 glass-panel bg-surface-container-low p-lg rounded-xl space-y-lg border border-surface-variant/50">
<h2 className="font-headline-lg text-headline-lg mb-md">Order Summary</h2>
<div className="space-y-md">
{/* <!-- Product Item --> */}
<div className="flex gap-md">
<div className="w-20 h-20 bg-surface-container-highest rounded-lg p-sm flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-contain mix-blend-multiply" data-alt="A premium high-tech smartphone with a sleek obsidian finish, floating against a clean white studio background with professional heroic lighting. The device features a seamless glass surface and metallic edges, embodying an aesthetic of precision engineering and modern luxury. Minimalist shadows ground the object, maintaining a light-mode tech atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu8nBVcMR1-E1I1JqZSq-qJOEdFZCdsBKEpJ0XU92-6KCgwz3dNH2PfZXVGWB0nE4dYjenpCBGgx950WS6cRqAeV2I0C2NNAcOPGfe6W-y1_EbZwZpTzQM3GbMzV5Ej_SgVtgNcNvkFCQsGZg5sCdGXfsG6iSp1QCYDxcMu1GGUP7Ob82AOhEf2oNxL4iLNM69MsnyI4JmNE1lXMP_m7PFXUVhDRaiDuZ7NFkJYJtf8nWDn2ceAmM72J8WbFyXroMB5FKCEo6Nzv0"/>
</div>
<div className="flex-1">
<h3 className="font-headline-md text-headline-md">MOBI X Pro</h3>
<p className="font-label-sm text-label-sm text-outline">Titanium Gray | 512GB</p>
<p className="font-headline-md text-headline-md mt-xs">$1,299.00</p>
</div>
</div>
{/* <!-- Product Item 2 --> */}
<div className="flex gap-md">
<div className="w-20 h-20 bg-surface-container-highest rounded-lg p-sm flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-contain mix-blend-multiply" data-alt="Modern noise-canceling headphones in a minimalist architectural setting, featuring matte charcoal textures and brushed aluminum details. The lighting is soft and directional, highlighting the ergonomic design and premium materials. The composition is airy and sophisticated, following the tech-premium minimalism brand identity with high contrast and clean lines." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4pVX8MEMJ5SibpgBwYX7SE9B_UifD9pd19QVKoUa55Jauoe4F0UyhtKU5_Olt1QTN3VCbjEe0KYZ7LmE81-q1hHcloGQhnYp_XgmxWiP0JSyGMxqGXQ_W0YCDI2CB1EWC32Dy_Rn91n8g1_eYHgF34Nr0UkK8eoWLW4_5L-C9eae_ArZtRDPxr36Wyx4RRT2ST8Hk3EGUsTpYsgovGYIxAoNkhBluroe_Yn-U_jrWO7rIFSTvRbmrksUJkcSK-Gv4szTaSTAW1pA"/>
</div>
<div className="flex-1">
<h3 className="font-headline-md text-headline-md">Sonic Wave Buds</h3>
<p className="font-label-sm text-label-sm text-outline">Active Noise Cancelling</p>
<p className="font-headline-md text-headline-md mt-xs">$249.00</p>
</div>
</div>
</div>
<div className="pt-lg border-t border-outline-variant space-y-sm">
<div className="flex justify-between">
<span className="font-body-md text-body-md text-on-surface-variant">Subtotal</span>
<span className="font-body-md text-body-md">$1,548.00</span>
</div>
<div className="flex justify-between">
<span className="font-body-md text-body-md text-on-surface-variant">Shipping</span>
<span className="font-body-md text-body-md text-primary">FREE</span>
</div>
<div className="flex justify-between">
<span className="font-body-md text-body-md text-on-surface-variant">Tax</span>
<span className="font-body-md text-body-md">$123.84</span>
</div>
</div>
<div className="pt-md border-t border-outline-variant flex justify-between items-end">
<div className="space-y-xs">
<span className="font-headline-lg text-headline-lg font-bold">Total</span>
<p className="font-label-sm text-label-sm text-outline">Including all fees</p>
</div>
<span className="font-display-md text-display-md text-primary">$1,671.84</span>
</div>
<div className="bg-primary/5 rounded-lg p-md mt-lg flex items-start gap-sm">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-primary">workspace_premium</span>
<p className="font-label-md text-label-md text-on-primary-fixed-variant">
                            TECHMOBI Guarantee: Your purchase is protected by our 2-year precision hardware warranty and 30-day effortless returns.
                        </p>
</div>
</div>
</div>
</div>
</main>
{/* <!-- Footer (Shared Component Strategy) --> */}
<footer className="w-full py-xl mt-xl bg-inverse-surface dark:bg-surface-container-lowest">
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-md px-gutter max-w-screen-2xl mx-auto">
<div className="col-span-2">
<div className="font-display-md text-display-md text-on-primary mb-md">TECHMOBI</div>
<p className="text-tertiary-fixed-dim font-label-md text-label-md max-w-xs">Precision engineered technology for the modern professional. Innovation at every touchpoint.</p>
</div>
<div className="space-y-sm">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-xs mb-sm">Shop</h4>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Store Locator</a>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Offers</a>
</div>
<div className="space-y-sm">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-xs mb-sm">Support</h4>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Track Order</a>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Help Center</a>
</div>
<div className="space-y-sm">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-xs mb-sm">Company</h4>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">About Us</a>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Careers</a>
</div>
<div className="space-y-sm">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-xs mb-sm">Legal</h4>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Terms of Service</a>
<a className="block text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Privacy Policy</a>
</div>
</div>
<div className="max-w-screen-2xl mx-auto px-gutter mt-xl pt-lg border-t border-white/10">
<p className="text-tertiary-fixed-dim font-label-md text-label-md opacity-80">© 2024 TECHMOBI. Precision Engineered.</p>
</div>
</footer>
</div>
  )
}
