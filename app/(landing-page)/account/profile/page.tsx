export default function EditProfile() {
  return (
    <div className="bg-background text-on-surface">
{/* <!-- Top Navigation Bar --> */}
<header className="fixed top-0 w-full z-50 flex justify-between items-center h-20 px-gutter w-full max-w-full bg-white/85 backdrop-blur-xl shadow-sm">
<div className="flex items-center gap-8">
<span className="font-display-md text-display-md font-bold tracking-tighter text-on-surface">TECHMOBI</span>
<nav className="hidden md:flex items-center gap-8">
<a className="text-secondary font-medium hover:text-primary transition-all duration-300" href="#">Shop</a>
<a className="text-secondary font-medium hover:text-primary transition-all duration-300" href="#">Innovation</a>
<a className="text-secondary font-medium hover:text-primary transition-all duration-300" href="#">Support</a>
</nav>
</div>
<div className="flex items-center gap-6">
<div className="flex items-center gap-4">
<button className="p-2 rounded-full hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-secondary">shopping_cart</span>
</button>
<button className="p-2 rounded-full hover:bg-surface-container transition-colors relative">
<span className="material-symbols-outlined text-secondary">notifications</span>
<span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
</button>
</div>
<div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border border-outline-variant/30">
<img alt="User avatar" className="w-full h-full object-cover" data-alt="A professional studio headshot of a refined man in his 30s with a clean-cut appearance. The lighting is crisp and modern with a neutral grey background, embodying a tech-premium aesthetic. The focus is sharp on his friendly expression, suggesting reliability and elite status in a high-end corporate setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFyo32xyHwjoztDddSi3p9nJm1KpAXGmc9A3k7NdI1JAUPPZdzp11jVEC90gPCFb2utZ9775cEfUb9IuC9iwXj7QFKBKakj0lr0xSRFXMn7xxvD3LFCzGfvoz40gMmnxHdp8rOntGDkPKQ-QCkmO87gvsfH4_zhn-BD3VcW-CacEYF7h9k-KuFIJtcv3S4xNxBOB5u_6jxcW419Ky_KPQBnbqqCw3xwYJnNmhQvRyr0-0ydeGdWt38-nl5q5ZE1avMF9Xwv3rV-FM"/>
</div>
</div>
</header>
{/* <!-- Side Navigation Bar --> */}
<aside className="hidden lg:flex flex-col pt-24 pb-8 fixed left-0 top-0 h-screen w-72 bg-surface border-r border-outline-variant/20 overflow-y-auto">
<div className="px-6 mb-8">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined">bolt</span>
</div>
<div>
<h2 className="font-headline-md text-headline-md text-on-surface">Alex Sterling</h2>
<p className="font-label-sm text-label-sm text-on-surface-variant">Pro Member since 2023</p>
</div>
</div>
</div>
<nav className="flex-1 flex flex-col">
<a className="flex items-center gap-4 text-primary bg-primary/5 border-r-4 border-primary px-6 py-4 font-label-md text-label-md" href="#">
<span className="material-symbols-outlined">dashboard</span>
                Overview
            </a>
<a className="flex items-center gap-4 text-on-surface-variant hover:bg-surface-container-high transition-colors duration-200 px-6 py-4 font-label-md text-label-md" href="#">
<span className="material-symbols-outlined">shopping_bag</span>
                Orders
            </a>
<a className="flex items-center gap-4 text-on-surface-variant hover:bg-surface-container-high transition-colors duration-200 px-6 py-4 font-label-md text-label-md" href="#">
<span className="material-symbols-outlined">verified_user</span>
                Security
            </a>
<a className="flex items-center gap-4 text-on-surface-variant hover:bg-surface-container-high transition-colors duration-200 px-6 py-4 font-label-md text-label-md" href="#">
<span className="material-symbols-outlined">payments</span>
                Payments
            </a>
<a className="flex items-center gap-4 text-on-surface-variant hover:bg-surface-container-high transition-colors duration-200 px-6 py-4 font-label-md text-label-md" href="#">
<span className="material-symbols-outlined">contact_support</span>
                Support
            </a>
</nav>
<div className="px-6 mt-auto">
<div className="bg-inverse-surface rounded-xl p-6 text-inverse-on-surface shadow-lg">
<p className="text-label-sm font-bold opacity-70 mb-2 uppercase tracking-widest">Upgrade</p>
<h4 className="text-headline-md font-bold mb-4">Upgrade to Elite</h4>
<button className="w-full bg-primary py-3 rounded-lg font-bold hover:bg-primary-container transition-all">Go Elite</button>
</div>
</div>
</aside>
{/* <!-- Main Content Canvas --> */}
<main className="lg:ml-72 pt-28 px-gutter pb-xl min-h-screen">
<div className="max-w-6xl mx-auto">
{/* <!-- Profile Header --> */}
<section className="flex flex-col md:flex-row items-center md:items-end gap-8 mb-lg border-b border-outline-variant/20 pb-lg">
<div className="relative">
<div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-surface-container">
<img alt="Alex Sterling" className="w-full h-full object-cover" data-alt="A high-resolution close-up portrait of a sophisticated man with an air of professional success. He is wearing a minimalist dark charcoal suit jacket over a crisp white shirt. The background is a soft, out-of-focus modern office space with subtle electric blue light accents, maintaining a premium tech-industry feel. The image is bright, airy, and sharp." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1L1J035RSfcw2PxxsLpYZjYcocHpt0wQrHPAS9jNacptVWMK-Fur9hsvFbvt3Yalh1yV3lHCbFCI0lQWZI4-fJQuhspEuhjSPVnH8BVf61ozibr9A82re6hleh2JZhgwjU-rw2ZyXvH-0K9nx0odzLdj1rnjKA0jsAbPEtHX5g1KFllfYHhVmBnIxmFVJOWVj3a-G7TieCMo-NLS8mDOdY7lKww3SkGzbGmzBzoKgHsqt26MK-UFJKsCOxNFgEBdTk-4cIdfW4zQ"/>
</div>
<div className="absolute bottom-2 right-2 bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-sm">check_circle</span>
</div>
</div>
<div className="text-center md:text-left flex-1">
<div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
<h1 className="text-display-md font-bold text-on-surface">Alex Sterling</h1>
<span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-label-sm font-bold rounded-full border border-primary/20 self-center md:self-auto">
                            Pro Member
                        </span>
</div>
<p className="text-body-lg text-secondary mb-4">Pro Member since 2023 • Seattle, WA</p>
<div className="flex flex-wrap justify-center md:justify-start gap-4">
<button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold shadow-md hover:shadow-xl transition-all flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">edit</span>
                            Edit Profile
                        </button>
<button className="bg-white border border-outline-variant/40 text-on-surface px-6 py-2 rounded-lg font-bold hover:bg-surface-container transition-all">
                            Public View
                        </button>
</div>
</div>
</section>
{/* <!-- Bento Grid Content --> */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
{/* <!-- Membership Status Card --> */}
<div className="col-span-1 md:col-span-4 bg-white rounded-xl p-8 shadow-[0_20px_40px_-15px_rgba(18,18,18,0.04)] border border-white/10 flex flex-col justify-between">
<div>
<div className="flex justify-between items-start mb-6">
<span className="material-symbols-outlined text-primary text-4xl">workspace_premium</span>
<span className="text-label-sm font-bold text-secondary-container bg-tertiary-container px-3 py-1 rounded-full">ACTIVE</span>
</div>
<h3 className="font-headline-lg text-headline-lg mb-2">Premium Elite</h3>
<p className="font-body-md text-secondary mb-8">Accessing the full TECHMOBI innovation ecosystem.</p>
</div>
<div>
<div className="flex justify-between text-label-sm mb-2">
<span className="font-bold">Next Milestone</span>
<span className="text-primary font-bold">85%</span>
</div>
<div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
<div className="h-full bg-primary rounded-full" style={{width: '85%'}}></div>
</div>
<p className="text-label-sm text-secondary mt-4">150 points until Founder status</p>
</div>
</div>
{/* <!-- Recent Orders Section --> */}
<div className="col-span-1 md:col-span-8 bg-white rounded-xl shadow-[0_20px_40px_-15px_rgba(18,18,18,0.04)] border border-white/10 overflow-hidden">
<div className="p-8 border-b border-outline-variant/20 flex justify-between items-center">
<h3 className="font-headline-md text-headline-md">Recent Orders</h3>
<a className="text-primary font-bold text-label-md hover:underline" href="#">View All</a>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-surface-container-low text-label-sm text-secondary uppercase tracking-wider">
<tr>
<th className="px-8 py-4">Product</th>
<th className="px-8 py-4">Order ID</th>
<th className="px-8 py-4">Date</th>
<th className="px-8 py-4">Status</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/10">
<tr className="hover:bg-surface-bright transition-colors">
<td className="px-8 py-6">
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden p-2">
<img alt="Nova X-1" className="w-full h-full object-contain" data-alt="A macro studio shot of a futuristic sleek smartphone with a glossy metallic blue finish. The device has a multi-lens camera array on the back and is positioned on a reflective white surface with soft gradient lighting. The style is clean, high-tech, and commercial-grade, emphasizing precision engineering." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVf7Gn6wdI7eQH51PzHrUybsVNijE1W8QMPTxVbRYWq_FXsSWFYl68l54Sx-2KsGvPF1oXtmZfo4FJhajKqgB6ZR9D9rDbAOuivGBGHGmDxvTESazrkWfDCUOTRgVC5n-osV9BJP68nkEyveP6RTkJPSHKwiMQTs5cOT-SPTxhwOpJyEqpWYVDWwx0StWQ_wHyPpwgw6eR2_tf8BmcT8ON7-IpvIYzxZCSycCVKSMgB_EOb8P5IZShQTLKxv21BMwJ8qRHPchBEZQ"/>
</div>
<span className="font-bold">Nova X-1 Smartphone</span>
</div>
</td>
<td className="px-8 py-6 font-label-md">#TM-82910</td>
<td className="px-8 py-6 font-label-md">Oct 24, 2023</td>
<td className="px-8 py-6">
<span className="px-3 py-1 bg-green-100 text-green-700 text-label-sm font-bold rounded-full">Delivered</span>
</td>
</tr>
<tr className="hover:bg-surface-bright transition-colors">
<td className="px-8 py-6">
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden p-2">
<img alt="TechMobi Earbuds" className="w-full h-full object-contain" data-alt="A pair of premium wireless earbuds resting in their sleek, matte black charging case. The case is open, showing a glowing electric blue LED indicator light. The shot is taken from a top-down artistic angle with dramatic soft shadows and high contrast, highlighting the premium industrial design and high-tech minimalist aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4LS4BLnCPL_HGIoX_8y8IzxV-hN3Ofik-uFuYmPuus-33_pXbKrTkkOkPTqGi6tayL2IKiRHuE9CfQIK0xmVkWrsaXn6Bu8cyOjm-m6wOTeYk-UDdURlubA02r_VsrB--SAoCdV4EeColB8syOu0Sj_DXQ_8YalZA8ipu8iDY7snYYyPeiSAv5gy7Rnq_ibjvNOofsEZSkcYJ65ab2rP-2OXxGvz-L8karrGdxwPCEPMJV06gvMz0rxmwudZAxlu2SVUDf04HqVY"/>
</div>
<span className="font-bold">TechMobi Earbuds Pro</span>
</div>
</td>
<td className="px-8 py-6 font-label-md">#TM-82915</td>
<td className="px-8 py-6 font-label-md">Oct 26, 2023</td>
<td className="px-8 py-6">
<span className="px-3 py-1 bg-blue-100 text-blue-700 text-label-sm font-bold rounded-full">Shipped</span>
</td>
</tr>
<tr className="hover:bg-surface-bright transition-colors">
<td className="px-8 py-6">
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden p-2">
<img alt="Watch 7" className="w-full h-full object-contain" data-alt="A minimalist tech-focused shot of a modern smartwatch with a bright OLED display showing health metrics. The watch has a sleek titanium frame and a white silicone strap, laying horizontally across a clean, textured grey background. The lighting is diffused and soft, creating a calm yet technologically advanced mood." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9gOEOBKV3DxlHLE9PgZf4leIVwWrz647Uz6SgUn0IkmBVt8H_99McyFQfk2Vxun4Wf0vEYt0fmX0LxTrsv4lq-IHKaTkN04nmn2aHcmqDR_xgz6L7bCP12SMHI5nB2ZNST7902Ox7Qplur9Ax-PxvxvKJQRx4i-bYv64mtN_EE-sHwWo0wC5--VyeyOYUQhBgdEHJR6U82zomeKBegkTTYwk4Mk0zDbj3urQtkq83H7IKXT0OtmNXb4GDedyOy4akCJbkG-k70mI"/>
</div>
<span className="font-bold">Aura Watch Series 7</span>
</div>
</td>
<td className="px-8 py-6 font-label-md">#TM-82921</td>
<td className="px-8 py-6 font-label-md">Oct 28, 2023</td>
<td className="px-8 py-6">
<span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-label-sm font-bold rounded-full">Processing</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
{/* <!-- Quick Actions Grid --> */}
<div className="col-span-1 md:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
<button className="flex items-center justify-between p-6 bg-white rounded-xl shadow-sm border border-white hover:border-primary/30 transition-all group">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span className="material-symbols-outlined">person_edit</span>
</div>
<div className="text-left">
<p className="font-bold">Edit Profile</p>
<p className="text-label-sm text-secondary">Update personal info</p>
</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</button>
<button className="flex items-center justify-between p-6 bg-white rounded-xl shadow-sm border border-white hover:border-primary/30 transition-all group">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span className="material-symbols-outlined">subscriptions</span>
</div>
<div className="text-left">
<p className="font-bold">Manage Subscriptions</p>
<p className="text-label-sm text-secondary">Billing &amp; Renewals</p>
</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</button>
<button className="flex items-center justify-between p-6 bg-white rounded-xl shadow-sm border border-white hover:border-primary/30 transition-all group">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span className="material-symbols-outlined">security</span>
</div>
<div className="text-left">
<p className="font-bold">Security Settings</p>
<p className="text-label-sm text-secondary">2FA &amp; Password</p>
</div>
</div>
<span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
</button>
</div>
{/* <!-- Featured Innovation Promo Card --> */}
<div className="col-span-1 md:col-span-12 relative h-80 rounded-2xl overflow-hidden bg-inverse-surface flex items-center p-gutter group">
<img alt="Innovation" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" data-alt="A cinematic, high-contrast shot of an abstract futuristic laboratory filled with holographic data displays and soft blue laser lines. The environment is sleek, dark, and professional, using a deep charcoal and electric blue color palette. A sense of motion is captured through subtle light trails, suggesting rapid innovation and advanced technology at the core of the TECHMOBI brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhLPbhgNHhGxjhNyLt8QeUnerCrCYFZYALWXxa9T7LVryVHDtTZSC9979pv9MF8ajnLAiuVhVpZPmvYPK9c1_EEa4zn2oFLANP1ZW5ZXlCkRRoxetGvIxKe0sUVAJf7kjnoWQfi5agI56DwfNJN7UQL92z4DRve5dBW2QADFuXVVN3guNcGMedelaWk0hN-5AZlTv0YqJiEayZZThzvoDZbD9GLXGjicg-AziQQqr_ysm6xUMSj-c0m7pCdnxzmYMDX1C_tb_kJ1s"/>
<div className="relative z-10 max-w-xl">
<span className="text-primary font-black tracking-widest text-label-sm mb-4 block uppercase">Innovation Preview</span>
<h2 className="text-display-md text-white font-bold mb-4">Discover the Quantum Series</h2>
<p className="text-body-lg text-white/70 mb-8">Exclusive early access for Elite members. Experience the future of mobile processing with our new 2nm architecture.</p>
<button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-container transition-all">Explore Tech</button>
</div>
</div>
</div>
</div>
</main>
{/* <!-- Mobile Navigation --> */}
<div className="md:hidden fixed bottom-0 left-0 w-full bg-white/85 backdrop-blur-xl border-t border-outline-variant/20 h-20 flex justify-around items-center z-50">
<button className="flex flex-col items-center text-primary">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined">dashboard</span>
<span className="text-[10px] font-bold mt-1">Overview</span>
</button>
<button className="flex flex-col items-center text-secondary">
<span className="material-symbols-outlined">shopping_bag</span>
<span className="text-[10px] font-medium mt-1">Orders</span>
</button>
<button className="flex flex-col items-center text-secondary">
<span className="material-symbols-outlined">verified_user</span>
<span className="text-[10px] font-medium mt-1">Security</span>
</button>
<button className="flex flex-col items-center text-secondary">
<span className="material-symbols-outlined">payments</span>
<span className="text-[10px] font-medium mt-1">Payments</span>
</button>
<button className="flex flex-col items-center text-secondary">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] font-medium mt-1">Profile</span>
</button>
</div>
</div>
  )
}
