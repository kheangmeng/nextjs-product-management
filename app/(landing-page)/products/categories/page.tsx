export default function ProductCategory() {
  return (
    <div className="bg-background text-on-background font-body-md">
{/* <!-- TopNavBar --> */}
<header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-xl border-b border-outline/10 shadow-sm">
<nav className="max-w-7xl mx-auto flex justify-between items-center px-gutter py-4">
<div className="text-headline-lg font-display-lg text-on-background tracking-tight">TECHMOBI</div>
<div className="hidden md:flex items-center gap-lg">
<a className="text-primary font-bold relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full text-label-md font-label-md" href="#">Smartphones</a>
<a className="text-secondary hover:text-primary transition-colors duration-200 text-label-md font-label-md" href="#">Laptops</a>
<a className="text-secondary hover:text-primary transition-colors duration-200 text-label-md font-label-md" href="#">Tablets</a>
<a className="text-secondary hover:text-primary transition-colors duration-200 text-label-md font-label-md" href="#">Trade-in</a>
<a className="text-secondary hover:text-primary transition-colors duration-200 text-label-md font-label-md" href="#">Support</a>
</div>
<div className="flex items-center gap-md">
<button className="p-xs text-secondary hover:text-primary transition-all duration-200 active:scale-95">
<span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
</button>
<button className="p-xs text-secondary hover:text-primary transition-all duration-200 active:scale-95">
<span className="material-symbols-outlined" data-icon="person">person</span>
</button>
</div>
</nav>
</header>
<main className="max-w-7xl mx-auto px-gutter py-md">
{/* <!-- Breadcrumbs --> */}
<nav className="flex items-center gap-xs mb-lg text-label-sm font-label-sm text-secondary">
<a className="hover:text-primary transition-colors" href="#">Home</a>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-background">Smartphones</span>
</nav>
<div className="flex flex-col lg:flex-row gap-lg">
{/* <!-- SideNavBar (Filters) --> */}
<aside className="h-full w-full lg:w-64 flex flex-col gap-sm py-md px-sm bg-surface-container-lowest lg:bg-transparent lg:border-r border-outline/10">
<div className="mb-md">
<h2 className="text-headline-md font-display-md text-on-background">Filters</h2>
<p className="text-label-sm font-label-sm text-secondary uppercase tracking-wider">Refine Results</p>
</div>
<div className="space-y-lg">
{/* <!-- Price Range --> */}
<div className="group">
<div className="flex items-center gap-xs text-primary font-bold mb-sm">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
<span className="text-label-md font-label-md">Price Range</span>
</div>
<div className="space-y-base">
<label className="flex items-center gap-sm cursor-pointer group">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-secondary group-hover:text-on-background transition-colors">Under $500</span>
</label>
<label className="flex items-center gap-sm cursor-pointer group">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-secondary group-hover:text-on-background transition-colors">$500 - $1,000</span>
</label>
<label className="flex items-center gap-sm cursor-pointer group">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-secondary group-hover:text-on-background transition-colors">$1,000+</span>
</label>
</div>
</div>
{/* <!-- Brand --> */}
<div className="group">
<div className="flex items-center gap-xs text-secondary hover:text-primary transition-all font-label-md mb-sm">
<span className="material-symbols-outlined" data-icon="branding_watermark">branding_watermark</span>
<span className="text-label-md">Brand</span>
</div>
<div className="space-y-base">
<label className="flex items-center gap-sm cursor-pointer">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-on-background">Nova Series</span>
</label>
<label className="flex items-center gap-sm cursor-pointer">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-secondary">Orbit Pro</span>
</label>
<label className="flex items-center gap-sm cursor-pointer">
<input className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4" type="checkbox"/>
<span className="text-body-md text-secondary">Zenith</span>
</label>
</div>
</div>
{/* <!-- Specs --> */}
<div className="group">
<div className="flex items-center gap-xs text-secondary hover:text-primary transition-all font-label-md mb-sm">
<span className="material-symbols-outlined" data-icon="memory">memory</span>
<span className="text-label-md">Processor</span>
</div>
<div className="space-y-base">
<label className="flex items-center gap-sm cursor-pointer">
<input className="border-outline-variant text-primary focus:ring-primary h-4 w-4" name="proc" type="radio"/>
<span className="text-body-md text-secondary">Titanium X2</span>
</label>
<label className="flex items-center gap-sm cursor-pointer">
<input className="border-outline-variant text-primary focus:ring-primary h-4 w-4" name="proc" type="radio"/>
<span className="text-body-md text-secondary">Vortex 9</span>
</label>
</div>
</div>
</div>
</aside>
{/* <!-- Product Grid Area --> */}
<section className="flex-1">
<div className="flex justify-between items-baseline mb-lg">
<h1 className="text-display-md font-display-md text-on-background">Nova Series</h1>
<span className="text-label-md font-label-md text-secondary">12 Results</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md">
{/* <!-- Product Card 1 --> */}
<div className="group relative bg-surface-container-lowest rounded-xl p-md shadow-sm hover:shadow-xl transition-all duration-300 border border-outline/5 overflow-hidden">
<div className="aspect-square mb-md flex items-center justify-center p-lg bg-surface-container-low rounded-lg group-hover:bg-white transition-colors duration-500">
<img alt="Nova X1" className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="A studio photograph of a sleek, high-end smartphone with a minimalist industrial design. The device features a metallic electric blue finish and a sophisticated triple-lens camera module. It is staged against a soft grey background with heroic lighting that emphasizes its premium build and smooth curves. The overall aesthetic is professional, clean, and futuristic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP4Q0x1Ii85wILfEjorLnNzFhIM_-qYr7-coJUo93Mrt_TfvC6_UR_Z712rWpfRcG6Njjnpv3KCIjOTWMdly_JpSxeS87AbJ3NrRqBc1R34eBXpxwYO_v_Q-cT8uQWsA2f5RcE5OxXWs3ecanFCdgbwBS6U_XS14Nqt0-_AMqlO2sVJeckPpHdg-3-VNz4l3-cp4B5LsZACGxzYa98Mth2qYVadng0gMmqNU18ZCdGHutyIvtYMYAsOBeqQerEB9-Og8LBczXZciQ"/>
</div>
<div className="space-y-xs">
<div className="flex justify-between items-start">
<h3 className="text-headline-md font-headline-md text-on-background">Nova X1 Pro</h3>
<span className="bg-primary/10 text-primary text-[10px] font-bold px-sm py-xs rounded-full uppercase">Flagship</span>
</div>
<p className="text-body-md text-secondary line-clamp-1">Titanium X2, 120Hz OLED, 512GB</p>
<p className="text-headline-lg font-display-md text-on-background mt-sm">$1,199.00</p>
</div>
<div className="mt-md flex gap-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
<button className="flex-1 py-sm bg-on-background text-surface-container-lowest rounded-lg font-label-md text-label-md hover:bg-secondary transition-colors">Quick View</button>
<button className="flex-1 py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-xs active:scale-95">
<span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                                Add
                            </button>
</div>
</div>
{/* <!-- Product Card 2 --> */}
<div className="group relative bg-surface-container-lowest rounded-xl p-md shadow-sm hover:shadow-xl transition-all duration-300 border border-outline/5 overflow-hidden">
<div className="aspect-square mb-md flex items-center justify-center p-lg bg-surface-container-low rounded-lg group-hover:bg-white transition-colors duration-500">
<img alt="Nova Ultra" className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="A front view of a premium smartphone with an edge-to-edge vibrant OLED display showing a high-tech abstract wallpaper in shades of deep charcoal and electric blue. The phone has an ultra-thin bezel and a premium glass finish. The scene is brightly lit with a clean white-space feel that evokes a sense of high-end technology and precision engineering." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIOw0upeRgtHbnjx-dm7sxrGLZ4A7HIcqx9lNVUJ0qU_l8kQKVXnvBmgd4vAJIhDCTNeKFwjeFyC5-A7aimMHWTKniP3yKFp9nsqqqaKBOJSabd7xb3wl6PuuTntj6R4cG7Y9cg7ivxGiyNpV9IJ3r8P8Scp8v484dSYPVNXBTq96z_35yaNdkmm0gJIrYYvz_-N6vrnwxHXWKqW4rqDrjOLXeCcZf5vRHPR0Kg1ERPgkt4s1Cr0bRLn5akoOGawmr_OcWmPmnoqg"/>
</div>
<div className="space-y-xs">
<h3 className="text-headline-md font-headline-md text-on-background">Nova Ultra</h3>
<p className="text-body-md text-secondary line-clamp-1">Vortex 9, 200MP Camera, 1TB</p>
<p className="text-headline-lg font-display-md text-on-background mt-sm">$1,499.00</p>
</div>
<div className="mt-md flex gap-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
<button className="flex-1 py-sm bg-on-background text-surface-container-lowest rounded-lg font-label-md text-label-md hover:bg-secondary transition-colors">Quick View</button>
<button className="flex-1 py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-xs active:scale-95">
<span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                                Add
                            </button>
</div>
</div>
{/* <!-- Product Card 3 --> */}
<div className="group relative bg-surface-container-lowest rounded-xl p-md shadow-sm hover:shadow-xl transition-all duration-300 border border-outline/5 overflow-hidden">
<div className="aspect-square mb-md flex items-center justify-center p-lg bg-surface-container-low rounded-lg group-hover:bg-white transition-colors duration-500">
<img alt="Nova SE" className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="A minimalist tech setup featuring a light-grey smartphone with a brushed aluminum frame. The device is captured at an artistic angle, showcasing its thin profile and seamless glass-to-metal transitions. The lighting is soft and diffused, creating a serene and modern high-tech atmosphere with subtle electric blue highlights reflecting off the screen edge." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuQz2kfligO3wghU4YdjY9u5PHzK40xx49PS1h4rW2SWgIrEyoyj9JPFMnvQs1AfPnECb4egwnhpGn4mzxFumNIk3ub36k5WLx0ydhKEGvLRWv_Dn8_cIOCyDiQPueAHWL4umUDLD2MDCvQ6d-1bJ1JD9S5a5bgyN7v1uQ8fUln_GD-ZJatYC26MS9o6S8OVaqyTJMd29_SRqYzD_spU1--JvNKJ-xRif-jqOCGVKw6bYUyRdbX9sF0QB05VN0BCD6Z76bNwTYtYo"/>
</div>
<div className="space-y-xs">
<h3 className="text-headline-md font-headline-md text-on-background">Nova SE</h3>
<p className="text-body-md text-secondary line-clamp-1">Efficient A1, Compact 6.1" OLED</p>
<p className="text-headline-lg font-display-md text-on-background mt-sm">$699.00</p>
</div>
<div className="mt-md flex gap-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
<button className="flex-1 py-sm bg-on-background text-surface-container-lowest rounded-lg font-label-md text-label-md hover:bg-secondary transition-colors">Quick View</button>
<button className="flex-1 py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-xs active:scale-95">
<span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                                Add
                            </button>
</div>
</div>
</div>
{/* <!-- Pagination/Load More --> */}
<div className="mt-xl flex justify-center">
<button className="px-xl py-md border border-outline/20 text-on-background font-label-md text-label-md hover:bg-on-background hover:text-white transition-all duration-300 rounded-lg">
                        Load More Models
                    </button>
</div>
</section>
</div>
</main>
{/* <!-- Footer --> */}
<footer className="bg-on-background w-full py-xl px-gutter grid grid-cols-1 md:grid-cols-4 gap-lg items-start text-surface-container-lowest mt-xl">
<div className="space-y-md">
<div className="text-headline-md font-display-md">TECHMOBI</div>
<p className="text-label-sm font-label-sm text-surface-variant opacity-70">Leading the next generation of mobile computing with precision and purpose.</p>
</div>
<div className="space-y-sm">
<h4 className="text-label-md font-bold text-primary">Products</h4>
<ul className="space-y-xs text-label-sm font-label-sm text-surface-variant">
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Smartphones</a></li>
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Audio Gear</a></li>
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Ecosystem</a></li>
</ul>
</div>
<div className="space-y-sm">
<h4 className="text-label-md font-bold text-primary">Company</h4>
<ul className="space-y-xs text-label-sm font-label-sm text-surface-variant">
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Sustainability</a></li>
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Accessibility</a></li>
<li><a className="hover:text-primary transition-opacity underline decoration-primary decoration-0 hover:decoration-2 underline-offset-4" href="#">Privacy Policy</a></li>
</ul>
</div>
<div className="space-y-sm">
<h4 className="text-label-md font-bold text-primary">Connect</h4>
<div className="flex gap-md">
<span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">public</span>
<span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">podcasts</span>
<span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">alternate_email</span>
</div>
</div>
<div className="md:col-span-4 pt-xl border-t border-surface-variant/10 text-center opacity-50">
<p className="text-label-sm font-label-sm">© 2024 TECHMOBI GLOBAL. ENGINEERED FOR PRECISION.</p>
</div>
</footer>
</div>
  )
}
