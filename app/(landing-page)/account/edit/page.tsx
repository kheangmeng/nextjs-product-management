export default function Profile() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
{/* <!-- SideNavBar --> */}
<aside className="bg-inverse-surface dark:bg-inverse-surface fixed left-0 top-0 h-full w-[280px] hidden md:flex flex-col border-r border-outline-variant/10 shadow-xl shadow-black/20 py-lg px-md gap-base z-[60]">
<div className="mb-xl px-sm">
<h1 className="font-headline-md text-headline-md font-black text-primary tracking-tighter">TECHMOBI</h1>
<p className="font-body-md text-label-md text-on-tertiary-fixed-variant opacity-70">Tech Ecosystem</p>
</div>
<nav className="flex flex-col gap-xs flex-grow">
<a className="flex items-center gap-md px-md py-sm text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-lg group" href="#">
<span className="material-symbols-outlined text-body-lg">dashboard</span>
<span className="font-label-md text-label-md">Overview</span>
</a>
<a className="flex items-center gap-md px-md py-sm text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-lg group" href="#">
<span className="material-symbols-outlined text-body-lg">inventory_2</span>
<span className="font-label-md text-label-md">Orders</span>
</a>
<a className="flex items-center gap-md px-md py-sm bg-primary/10 text-primary border-r-4 border-primary rounded-r-lg group translate-x-1 duration-200" href="#">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-body-lg">verified_user</span>
<span className="font-label-md text-label-md">Security</span>
</a>
<a className="flex items-center gap-md px-md py-sm text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-lg group" href="#">
<span className="material-symbols-outlined text-body-lg">payments</span>
<span className="font-label-md text-label-md">Payments</span>
</a>
<a className="flex items-center gap-md px-md py-sm text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-lg group" href="#">
<span className="material-symbols-outlined text-body-lg">contact_support</span>
<span className="font-label-md text-label-md">Support</span>
</a>
</nav>
<div className="mt-auto px-md py-md bg-white/5 rounded-xl border border-white/10">
<p className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-1">System Status</p>
<p className="font-body-md text-label-md text-on-tertiary-fixed-variant flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span> Optimal
            </p>
</div>
</aside>
{/* <!-- TopNavBar --> */}
<header className="bg-surface/85 backdrop-blur-xl fixed top-0 right-0 w-full md:w-[calc(100%-280px)] h-16 flex justify-between items-center px-gutter ml-auto border-b border-outline-variant/10 shadow-md shadow-on-surface/5 z-50">
<div className="flex items-center gap-md">
<button className="md:hidden p-base">
<span className="material-symbols-outlined">menu</span>
</button>
<div className="relative hidden sm:block">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-md text-label-md focus:ring-2 focus:ring-primary w-64 transition-all" placeholder="Search ecosystem..." type="text"/>
</div>
</div>
<div className="flex items-center gap-md">
<button className="text-on-surface-variant hover:text-primary transition-colors duration-200 relative">
<span className="material-symbols-outlined">notifications</span>
<span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full"></span>
</button>
<button className="text-on-surface-variant hover:text-primary transition-colors duration-200">
<span className="material-symbols-outlined">settings</span>
</button>
<div className="h-8 w-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/20 shadow-sm">
<img alt="User profile avatar" className="w-full h-full object-cover" data-alt="A high-end professional headshot of a person with a friendly but confident expression, set against a blurred minimalist architectural background with neutral tones. The lighting is soft and cinematic, highlighting the clear skin and thoughtful eyes, fitting a premium tech executive persona. The overall image has a clean, high-resolution aesthetic with subtle blue undertones to match the brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZQSLCe7d-2wIMXOEzQdjYp7RXwZ_Jy3r-5OWmpmVjKCO_UQog6gyCTTfl-DF_wWbXk46NzBN90YfX2F9KvmslCAsEcgIMvP8V4uZvI33zb55jxemqbQCdaYhlGl8SUTL1fgUAAaYxmpyjarsKcDFmjenzYzmqkZPP2Hkg74ghgFlcBAtda4TmWrHfrh1RulbYqxqFhUEX35zG80Dqpw-wyWnCtma6bCcthSLOeNxFZjEcPhavrNT8Ij84GJ_cwhoVyXR6yXiLZFY"/>
</div>
</div>
</header>
{/* <!-- Main Content Canvas --> */}
<main className="pt-24 pb-xl px-gutter md:ml-[280px] min-h-screen">
<div className="max-w-4xl mx-auto">
{/* <!-- Header Section --> */}
<div className="mb-lg">
<h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Edit Profile</h2>
<p className="font-body-md text-on-surface-variant">Manage your public identity and account settings across the TECHMOBI ecosystem.</p>
</div>
<form className="space-y-md">
{/* <!-- Profile Picture Section --> */}
<div className="glass-card rounded-xl p-md shadow-md border border-outline-variant/10 flex flex-col md:flex-row items-center gap-lg">
<div className="relative group">
<div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl bg-surface-container">
<img alt="Alex Sterling" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" data-alt="Close up portrait of Alex Sterling, a professional male in his early 30s with short styled dark hair and a confident gaze. The background is a sleek, modern office space with soft lighting and cool-toned color grading. The image conveys a sense of innovation and digital leadership, using high-key lighting to emphasize cleanliness and modern professionalism." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJAuPUMdByr_5CGSaRG_2wV5fZwoRMFMJoN4b522ZzoCIDH75pzypdubHcszV7sg0lF_66wLyxCOZ1z3H05VLGi4EAAlf7lOnQhYRjo2T9gPj9-UdZSX8L2E4FXKqWTgLIOO1jrds9MQd879-asKPrPxAV9lxSVMlKvKHS3l_vg6u5SwObvQzvzgoR7g0ohETXnReYJRrYnHyhn6xtzOY8Q16ok3Pbk8SfKYq-CXn-AQihaw6mRjLs-2cOqC9gZ3QEKqR28dJjcFQ"/>
</div>
<button className="absolute bottom-1 right-1 bg-primary text-on-primary p-2 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all" type="button">
<span className="material-symbols-outlined text-sm">photo_camera</span>
</button>
</div>
<div className="text-center md:text-left">
<h3 className="font-headline-md text-headline-md mb-1">Alex Sterling</h3>
<p className="font-body-md text-on-surface-variant mb-base">Recommended size: 800x800px. JPG or PNG.</p>
<div className="flex flex-wrap justify-center md:justify-start gap-sm">
<button className="px-md py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm" type="button">Upload New</button>
<button className="px-md py-2 bg-transparent border border-outline-variant text-on-surface-variant rounded-lg font-label-md text-label-md hover:bg-surface-container transition-colors" type="button">Remove</button>
</div>
</div>
</div>
{/* <!-- Bento Grid Form Layout --> */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-md">
{/* <!-- Name --> */}
<div className="glass-card rounded-xl p-md shadow-md border border-outline-variant/10">
<label className="block font-label-md text-label-md text-on-surface-variant mb-2">Full Name</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-md">person</span>
<input className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-3 pl-10 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/30" type="text" value="Alex Sterling"/>
</div>
</div>
{/* <!-- Email --> */}
<div className="glass-card rounded-xl p-md shadow-md border border-outline-variant/10">
<label className="block font-label-md text-label-md text-on-surface-variant mb-2">Email Address</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-md">mail</span>
<input className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-3 pl-10 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/30" type="email" value="alex.sterling@techmobi.io"/>
</div>
</div>
{/* <!-- Phone --> */}
<div className="glass-card rounded-xl p-md shadow-md border border-outline-variant/10">
<label className="block font-label-md text-label-md text-on-surface-variant mb-2">Phone Number</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-md">call</span>
<input className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-3 pl-10 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/30" type="tel" value="+1 (206) 555-0128"/>
</div>
</div>
{/* <!-- Location --> */}
<div className="glass-card rounded-xl p-md shadow-md border border-outline-variant/10">
<label className="block font-label-md text-label-md text-on-surface-variant mb-2">Location</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-md">location_on</span>
<input className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-3 pl-10 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/30" type="text" value="Seattle, WA"/>
</div>
</div>
{/* <!-- Bio - Spans 2 columns --> */}
<div className="md:col-span-2 glass-card rounded-xl p-md shadow-md border border-outline-variant/10">
<label className="block font-label-md text-label-md text-on-surface-variant mb-2">Short Bio</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-4 text-on-surface-variant/50 text-md">history_edu</span>
<textarea className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-3 pl-10 pr-4 text-body-md text-on-surface placeholder:text-on-surface-variant/30 resize-none" rows={4}>Product Lead at TECHMOBI. Passionate about ecosystem architectural integrity and premium hardware integration. Building the future of connected intelligence.</textarea>
</div>
<p className="text-right text-label-sm text-on-surface-variant mt-2 opacity-60">144 / 250 characters</p>
</div>
</div>
{/* <!-- Action Buttons --> */}
<div className="flex flex-col sm:flex-row items-center justify-end gap-md pt-lg">
<button className="w-full sm:w-auto px-xl py-3 text-label-md font-bold text-on-surface-variant hover:bg-surface-container rounded-lg transition-all order-2 sm:order-1" type="button">
                        Cancel
                    </button>
<button className="w-full sm:w-auto px-xl py-3 text-label-md font-bold bg-primary text-on-primary rounded-lg shadow-lg hover:bg-primary-container hover:shadow-primary/20 active:scale-[0.98] transition-all order-1 sm:order-2" type="submit">
                        Save Changes
                    </button>
</div>
</form>
{/* <!-- Location Map Context - Visual Anchor --> */}
<div className="mt-xl glass-card rounded-xl overflow-hidden border border-outline-variant/10 shadow-lg">
<div className="px-md py-md bg-surface-container-low flex justify-between items-center">
<div className="flex items-center gap-base">
<span className="material-symbols-outlined text-primary">explore</span>
<span className="font-label-md text-on-surface">Verified Location: Seattle, WA</span>
</div>
<span className="px-sm py-1 bg-emerald-500/10 text-emerald-600 text-label-sm rounded-full">Primary Office</span>
</div>
<div className="h-48 w-full bg-surface-container-highest relative">
<img alt="Seattle Skyline Map View" className="w-full h-full object-cover opacity-60 grayscale" data-alt="A stylized, architectural bird's eye view of the Seattle skyline at twilight, featuring the Space Needle and modern skyscrapers with warm city lights. The image has a clean, high-contrast aesthetic with deep blues and glowing ambers, appearing as a professional backdrop for a location setting in a premium application. The lighting is dramatic yet elegant, suggesting a high-tech urban environment." data-location="Seattle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZh5Xa14AB-IJzjrmIdjmbmEiTz34WtxGY0tC1aVu6VaW60gzQIostUvyI4JQVn34dgpp5V_i0lJwEIJE0QDJDDvKV2qaBNLvzPW9nOW2u_0rmWJiiGONNOY-FwL98ZGz4z45PVW_pHYgxibaB9rZ3YEpxZ_QeogfVlJGUnjYY-6yU4ihKEYGiqSUXFHE-QgXl0WariXetEtyfl5CH9ZWsrbYE0mGE0f2xRDntZQgFJBVvv6RKMp716i__G6_pOBOL6R-P7a4AgM0"/>
<div className="absolute inset-0 flex items-center justify-center">
<div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
<div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(0,88,188,0.8)]"></div>
</div>
</div>
</div>
</div>
</div>
</main>
{/* <!-- FAB (Suppressed on Details/Transactional as per mandate) --> */}
</div>
  )
}
