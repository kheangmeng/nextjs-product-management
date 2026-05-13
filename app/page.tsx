import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from "@/components/site-footer";

export default function App() {
  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      {/* <!-- TopAppBar --> */}
      <header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-xl border-b border-outline/10 shadow-sm">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-gutter py-4">
      <div className="text-headline-lg font-display-lg text-on-background tracking-tight">TECHMOBI</div>
      {/* <!-- Desktop Links --> */}
      <div className="hidden md:flex items-center space-gap gap-8">
      <a className="text-label-md font-label-md text-primary font-bold relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full" href="#">Smartphones</a>
      <a className="text-label-md font-label-md text-secondary hover:text-primary transition-colors duration-200" href="#">Laptops</a>
      <a className="text-label-md font-label-md text-secondary hover:text-primary transition-colors duration-200" href="#">Tablets</a>
      <a className="text-label-md font-label-md text-secondary hover:text-primary transition-colors duration-200" href="#">Trade-in</a>
      <a className="text-label-md font-label-md text-secondary hover:text-primary transition-colors duration-200" href="#">Support</a>
      </div>
      {/* <!-- Actions --> */}
      <div className="flex items-center gap-base">
      <button className="p-2 text-secondary hover:text-primary transition-all active:scale-95">
      <span className="material-symbols-outlined">shopping_cart</span>
      </button>
      <button className="p-2 text-secondary hover:text-primary transition-all active:scale-95">
      <span className="material-symbols-outlined">person</span>
      </button>
      </div>
      </nav>
      </header>
      <main>
      {/* <!-- Hero Section --> */}
      <section className="hero-gradient relative overflow-hidden py-xl md:py-[120px]">
      <div className="max-w-7xl mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 items-center gap-lg">
      <div className="z-10 order-2 md:order-1">
      <span className="text-primary font-bold tracking-widest text-label-sm mb-sm block">FLAGSHIP SERIES</span>
      <h1 className="text-display-lg font-display-lg mb-sm text-on-background">Nova X-1</h1>
      <p className="text-headline-md font-headline-md text-secondary mb-lg">Innovation in your hands. Experience the peak of mobile engineering.</p>
      <div className="flex gap-md">
      <button className="bg-primary text-on-primary px-lg py-4 rounded-lg font-label-md hover:opacity-90 transition-all shadow-lg active:scale-95">Shop Now</button>
      <button className="bg-transparent border border-outline/20 text-on-background px-lg py-4 rounded-lg font-label-md hover:bg-surface-container-low transition-all active:scale-95">Learn More</button>
      </div>
      </div>
      <div className="order-1 md:order-2 relative flex justify-center items-center">
      <div className="absolute w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
      <img alt="Nova X-1 Smartphone" className="w-full max-w-[450px] drop-shadow-2xl z-10" data-alt="A sleek, futuristic smartphone floating against a minimalist light gray studio background. The device features a metallic deep charcoal finish with a large, polished camera lens array and thin, vibrant electric blue light accents reflecting off its edge. The lighting is bright and high-end, emphasizing the premium glass textures and professional build quality of this modern mobile device." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdueAgDMblBxiDXkqgcp5VVibLuphGWRE2as7OHNhR1Q0J_MYISQgIJ9YT8XF3J73APsY0FoZcRSHY-lNbQCP4ruxLmXTb9rtr7jCysGT1ki-QPi9tQUd9vFv8vGpJo0lNl_jNOIboUcdBxm8yQ7SK7fj6hL1Wh2nxRgYGoONEPVvRohARdg3cbaz7LobRMg1M-kU0RG74kSCXeDnoQ1yNcjLJc1-TXTB7OZer7Ou6hlTCLOhxhrdZDGkNvuUTFjrRxl59UZnPrbk"/>
      </div>
      </div>
      </section>
      {/* <!-- Categories: Ecosystem --> */}
      <section className="py-xl bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-gutter">
      <h2 className="text-display-md font-display-md text-on-background mb-lg text-center md:text-left">Shop by Ecosystem</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
      {/* <!-- iPhone --> */}
      <a className="group relative overflow-hidden rounded-xl aspect-square bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300" href="#">
      <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" data-alt="A minimalist overhead shot of several high-end smartphones arranged neatly on a pristine white marble surface. The lighting is soft and diffused, creating a serene and premium aesthetic. The color palette is composed of cool whites, subtle grays, and deep black device screens, capturing a sense of professional tech elegance." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrOretGiJVIO6x5bbfQxmve9cNfXlWyokPextm4rynzpBBpY5O8LbvCtlXbjXU6OdZompuN8M9XVaZZqYG0J06V8ycNvIW2fbmPH7TlVKE2Z6P9xXq9PzblAkuQFcMGmkfbq9xGArHpfl855i-CjynPPx6vIAl1gJWuqIiK8vjaztHjSud59SoL3PYur1ariO_gnATVJap3IVkK4xUr37av_oEgZDnsjQ8D4G8J56VgBTqy2w91h2nGmlHXx4SGipDAn7yb5to3iA"/>
      <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent flex flex-col justify-end p-md">
      <span className="text-on-primary font-bold text-label-md">iPhone</span>
      </div>
      </a>
      {/* <!-- Samsung --> */}
      <a className="group relative overflow-hidden rounded-xl aspect-square bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300" href="#">
      <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" data-alt="Close-up of a modern smartphone with a curved glass display showing vibrant abstract blue and purple colors. The device is resting on a dark, reflective surface that catches the ambient blue light. The mood is sophisticated and high-tech, focusing on the precision of the hardware manufacturing." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMehGTltP7zsFVYhgGlRhLSJJpYfrMv8P_yLl8ZUQ3jYPDl_OEIwqZi6cjWsv-jSmu-4TisuNqG530gf5CbhOmpafC8abIIZK2MK6cacH3AcJHyitW4P-FA3q0S93V45pkYOG3YAX8uIYn1M1OC0UAyk8r86pnMUhnnd0FJ_Q5Kk9_fqoFiOzHkIdpjMx-xIC1zEma1HBYVRBL7IRRoinAtfffWPTXQeQ2Mx8BPX-_8QqUs9Ht1c-vG6ToPxmntGf2B_sextDN-64"/>
      <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent flex flex-col justify-end p-md">
      <span className="text-on-primary font-bold text-label-md">Samsung</span>
      </div>
      </a>
      {/* <!-- Google Pixel --> */}
      <a className="group relative overflow-hidden rounded-xl aspect-square bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300" href="#">
      <img className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" data-alt="A professional product shot of a smartphone lying flat, emphasizing its unique camera bar across the back. The background is a clean neutral gray, creating a high-contrast minimalist look. The lighting highlights the matte textures of the device and the premium aluminum accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuArtVQSWA7-8VXKKotgvbMEZMgM931e_dQK-vcqK4gKEWVah_1d03EIUnn1vG6ZlqlgNk25gBmz29FDWAlusZ1VS6Gqj_Ua-huAAmbfRd0czSBRL6wrzO_EbnhJtMmWzqIq2HM-lQmAdRcY6aTcvmnm1fzHpQ05x_ylj3GUIDmtghfWEeFgTEpSJrKk2hE6-pPskpFh3Xdq6fZ86ApKZuJ2oE0hOQLo9-vXUARFtJLWt_0KAX8--2h4duWfBHL-5ksYi2Q-4vQ51MM"/>
      <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent flex flex-col justify-end p-md">
      <span className="text-on-primary font-bold text-label-md">Google Pixel</span>
      </div>
      </a>
      {/* <!-- Ecosystem Other --> */}
      <a className="group relative overflow-hidden rounded-xl aspect-square bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300" href="#">
      <div className="absolute inset-0 flex items-center justify-center p-xl">
      <span className="material-symbols-outlined text-[64px] text-primary/20 group-hover:text-primary/40 transition-colors">devices_other</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent flex flex-col justify-end p-md">
      <span className="text-on-primary font-bold text-label-md">Other Devices</span>
      </div>
      </a>
      </div>
      </div>
      </section>
      {/* <!-- Shop by Category Section --> */}
      <section className="py-xl bg-background border-t border-outline/5">
      <div className="max-w-7xl mx-auto px-gutter">
      <h2 className="text-display-md font-display-md text-on-background mb-lg text-center md:text-left">Shop by Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
      {/* <!-- Smartphones --> */}
      <a className="group relative overflow-hidden rounded-xl h-64 bg-surface-container-high shadow-sm hover:shadow-xl transition-all duration-500" href="#">
      <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/0 transition-colors duration-500"></div>
      <div className="relative h-full flex flex-col items-center justify-center p-md">
      <span className="material-symbols-outlined text-[48px] text-primary mb-sm group-hover:scale-110 transition-transform duration-500">smartphone</span>
      <h3 className="text-headline-md font-headline-md text-on-surface">Smartphones</h3>
      <p className="text-label-sm text-secondary mt-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">View latest models</p>
      </div>
      </a>
      {/* <!-- Laptops --> */}
      <a className="group relative overflow-hidden rounded-xl h-64 bg-surface-container-high shadow-sm hover:shadow-xl transition-all duration-500" href="#">
      <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/0 transition-colors duration-500"></div>
      <div className="relative h-full flex flex-col items-center justify-center p-md">
      <span className="material-symbols-outlined text-[48px] text-primary mb-sm group-hover:scale-110 transition-transform duration-500">laptop_mac</span>
      <h3 className="text-headline-md font-headline-md text-on-surface">Laptops</h3>
      <p className="text-label-sm text-secondary mt-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">High-performance tech</p>
      </div>
      </a>
      {/* <!-- Tablets --> */}
      <a className="group relative overflow-hidden rounded-xl h-64 bg-surface-container-high shadow-sm hover:shadow-xl transition-all duration-500" href="#">
      <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/0 transition-colors duration-500"></div>
      <div className="relative h-full flex flex-col items-center justify-center p-md">
      <span className="material-symbols-outlined text-[48px] text-primary mb-sm group-hover:scale-110 transition-transform duration-500">tablet_android</span>
      <h3 className="text-headline-md font-headline-md text-on-surface">Tablets</h3>
      <p className="text-label-sm text-secondary mt-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">Portability defined</p>
      </div>
      </a>
      {/* <!-- Accessories --> */}
      <a className="group relative overflow-hidden rounded-xl h-64 bg-surface-container-high shadow-sm hover:shadow-xl transition-all duration-500" href="#">
      <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/0 transition-colors duration-500"></div>
      <div className="relative h-full flex flex-col items-center justify-center p-md">
      <span className="material-symbols-outlined text-[48px] text-primary mb-sm group-hover:scale-110 transition-transform duration-500">headphones</span>
      <h3 className="text-headline-md font-headline-md text-on-surface">Accessories</h3>
      <p className="text-label-sm text-secondary mt-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">Enhance your gear</p>
      </div>
      </a>
      </div>
      </div>
      </section>
      {/* <!-- Top Sellers --> */}
      <section className="py-xl bg-background">
      <div className="max-w-7xl mx-auto px-gutter">
      <div className="flex justify-between items-end mb-lg">
      <div>
      <h2 className="text-display-md font-display-md text-on-background">Top Sellers</h2>
      <p className="text-body-md text-secondary">The most coveted devices this month.</p>
      </div>
      <a className="text-primary font-bold text-label-md flex items-center gap-xs hover:underline decoration-2 underline-offset-4" href="#">
                          View All <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
      </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
      {/* <!-- Product Card 1 --> */}
      <div className="group bg-surface-container-lowest p-md rounded-xl border border-outline/5 shadow-sm hover:shadow-2xl transition-all duration-500">
      <div className="bg-surface-container rounded-lg p-xl mb-md flex justify-center items-center overflow-hidden">
      <img className="h-64 object-contain group-hover:scale-110 transition-transform duration-500" data-alt="A front and side view of a flagship smartphone with a titanium frame. The screen is bright, showcasing a professional wallpaper. The lighting is cool-toned and studio-perfect, emphasizing the clean lines and premium materials." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi_M1lNESzvRLS5i85w2AHSqIpojx1RGn657i43trDS3EqFWdYs8pXD6Kt4O8mMEgkr_Fy6SmqXbfaPO6jYf7bDksPcp089GwkCDvbaO8ydH6AdSZYix23vTxR766lzYkL334_HEvoe1QCGuie2utoUW2OxCwntvfhEjn7dxvmbwCvA3rXVKOzwJ7s4QlH-Z90vZKbj-IE_LcPsuPy0923_kOGcEjKGcy-4cl3jtgin8JQQ76dqUOeN0q1gVumFYipG0W-znjLfwI"/>
      </div>
      <div className="flex flex-col gap-xs">
      <span className="text-secondary text-label-sm uppercase tracking-widest">Premium Edition</span>
      <h3 className="text-headline-md font-headline-md text-on-background">ProMax Ultra 15</h3>
      <div className="flex justify-between items-center mt-sm">
      <span className="text-primary font-bold text-headline-md">$1,199.00</span>
      <button className="bg-on-background text-on-primary px-md py-2 rounded-lg text-label-sm font-bold active:scale-95 transition-transform">Quick View</button>
      </div>
      </div>
      </div>
      {/* <!-- Product Card 2 --> */}
      <div className="group bg-surface-container-lowest p-md rounded-xl border border-outline/5 shadow-sm hover:shadow-2xl transition-all duration-500">
      <div className="bg-surface-container rounded-lg p-xl mb-md flex justify-center items-center overflow-hidden">
      <img className="h-64 object-contain group-hover:scale-110 transition-transform duration-500" data-alt="A high-performance smartphone captured in a dynamic angle to show its slim profile and polished glass finish. The background is a soft gradient of blue and charcoal. High-key lighting creates crisp highlights on the metal bezel and glass back." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmvCWMJgsWYLJ2bPMFYlmwKMC_-vssMX-vU7NwDqpOivpo4X8cBm-vhnNFJYdTj3sGYrWifycynsdKRe7MNAUe6WtGbnIlQW8JtjjvU_qW_kN_MLJcHeXk9abV7ynJEVTvcHVMT2caryQB0KFCri1H3hdi8S9KlSrCIhV5Yv15754WqEGwX4XTLad7fFgMUlDc8eVXfC8QtXzgfb2O5f5IKH6PgoWFmXtpIkvoru78M94K4ZiEXtkgGUXp4LH7Ndb7Mfhtqpelsgo"/>
      </div>
      <div className="flex flex-col gap-xs">
      <span className="text-secondary text-label-sm uppercase tracking-widest">Compact Pro</span>
      <h3 className="text-headline-md font-headline-md text-on-background">Nebula Core G3</h3>
      <div className="flex justify-between items-center mt-sm">
      <span className="text-primary font-bold text-headline-md">$899.00</span>
      <button className="bg-on-background text-on-primary px-md py-2 rounded-lg text-label-sm font-bold active:scale-95 transition-transform">Quick View</button>
      </div>
      </div>
      </div>
      {/* <!-- Product Card 3 --> */}
      <div className="group bg-surface-container-lowest p-md rounded-xl border border-outline/5 shadow-sm hover:shadow-2xl transition-all duration-500">
      <div className="bg-surface-container rounded-lg p-xl mb-md flex justify-center items-center overflow-hidden">
      <img className="h-64 object-contain group-hover:scale-110 transition-transform duration-500" data-alt="An elegant smartphone with a pearlescent white finish and gold metallic accents around the camera module. The image is bright and airy, representing a luxury tech aesthetic. The product is perfectly centered with soft ambient shadows underneath." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5Y94PkE52_HSvU4HRD9abRMhefBLknHWEderpzwegKxtNsXMjaBClNLfIZ-flk6kZxrL9MQSLcIGIPlvJPgX2igI6uqPc7V_ZM5iUq-ZrBDyKz1-mnkfz-Wi2hlsWlhm5Z18ME5KWMJmZFeSRq4SQDzup_-SKqjd1p1jxLm0hZNL7n1yLsJdk7G2Rz2Ykxj0-2K8BitsNllMgG4cbGaachJlyeG7I9eUAhI8LlhVnLxyF5NSbMeOFDE7dtyMUBQGFmEmKET654SM"/>
      </div>
      <div className="flex flex-col gap-xs">
      <span className="text-secondary text-label-sm uppercase tracking-widest">Limited Finish</span>
      <h3 className="text-headline-md font-headline-md text-on-background">Z-Fold Horizon</h3>
      <div className="flex justify-between items-center mt-sm">
      <span className="text-primary font-bold text-headline-md">$1,499.00</span>
      <button className="bg-on-background text-on-primary px-md py-2 rounded-lg text-label-sm font-bold active:scale-95 transition-transform">Quick View</button>
      </div>
      </div>
      </div>
      </div>
      </div>
      </section>
      {/* <!-- Value Propositions --> */}
      <section className="py-xl border-t border-outline/5 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-gutter">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
      <div className="flex flex-col items-center text-center group">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-md group-hover:bg-primary transition-colors duration-300">
      <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors">public</span>
      </div>
      <h4 className="text-headline-md font-headline-md mb-xs">Free Global Shipping</h4>
      <p className="text-body-md text-secondary">Premium logistics network delivering to over 150 countries without cost.</p>
      </div>
      <div className="flex flex-col items-center text-center group">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-md group-hover:bg-primary transition-colors duration-300">
      <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors">verified_user</span>
      </div>
      <h4 className="text-headline-md font-headline-md mb-xs">24-Month Warranty</h4>
      <p className="text-body-md text-secondary">Extended peace of mind with our comprehensive pro-level hardware protection.</p>
      </div>
      <div className="flex flex-col items-center text-center group">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-md group-hover:bg-primary transition-colors duration-300">
      <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors">currency_exchange</span>
      </div>
      <h4 className="text-headline-md font-headline-md mb-xs">Top Trade-in Deals</h4>
      <p className="text-body-md text-secondary">Upgrade easily with the industry's highest valuation for your old devices.</p>
      </div>
      </div>
      </div>
      </section>
      {/* <!-- Newsletter --> */}
      <section className="py-xl bg-on-background text-on-primary">
      <div className="max-w-3xl mx-auto px-gutter text-center">
      <h2 className="text-display-md font-display-md mb-sm">Stay Ahead</h2>
      <p className="text-body-lg text-surface-variant mb-lg">Join the TECHMOBI elite for early access to product launches and exclusive tech insights.</p>
      <form className="flex flex-col md:flex-row gap-base mx-auto">
      <input className="flex-grow bg-white/10 border-none rounded-lg px-md py-4 text-on-primary placeholder:text-surface-variant focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Enter your email" type="email"/>
      <button className="bg-primary text-on-primary font-bold px-lg py-4 rounded-lg hover:opacity-90 active:scale-95 transition-all">Join Now</button>
      </form>
      <p className="mt-md text-label-sm text-surface-variant/60">By signing up, you agree to our Privacy Policy.</p>
      </div>
      </section>
      </main>
      {/* <!-- Footer --> */}
      <footer className="w-full py-xl px-gutter grid grid-cols-1 md:grid-cols-4 gap-lg items-start bg-on-background">
      <div className="flex flex-col gap-md">
      <div className="text-headline-md font-display-md text-surface-container-lowest">TECHMOBI</div>
      <p className="text-label-sm text-surface-variant">ENGINEERED FOR PRECISION.</p>
      </div>
      <div className="flex flex-col gap-sm">
      <h5 className="text-on-primary font-bold text-label-md mb-xs">Shop</h5>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Flagship Phones</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Certified Pre-owned</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Accessories</a>
      </div>
      <div className="flex flex-col gap-sm">
      <h5 className="text-on-primary font-bold text-label-md mb-xs">Company</h5>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Privacy Policy</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Terms of Service</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Sustainability</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Accessibility</a>
      </div>
      <div className="flex flex-col gap-sm">
      <h5 className="text-on-primary font-bold text-label-md mb-xs">Support</h5>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Contact Experts</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Order Tracking</a>
      <a className="text-label-sm text-surface-variant hover:text-primary transition-opacity underline-offset-4 hover:underline" href="#">Returns</a>
      </div>
      <div className="md:col-span-4 pt-lg border-t border-surface-variant/10 text-center">
      <p className="text-label-sm text-surface-variant">© 2024 TECHMOBI GLOBAL. ALL RIGHTS RESERVED.</p>
      </div>
      </footer>
</div>
  )
}
