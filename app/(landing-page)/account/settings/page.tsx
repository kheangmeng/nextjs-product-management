export default function Settings() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
{/* <!-- SideNavBar --> */}
<aside className="fixed left-0 top-0 h-full w-[280px] hidden md:flex flex-col bg-inverse-surface dark:bg-inverse-surface border-r border-outline-variant/10 shadow-xl shadow-black/20 z-50 py-lg px-md gap-base">
<div className="mb-lg px-base">
<h1 className="font-headline-md text-headline-md font-black text-primary dark:text-primary-fixed-dim">TECHMOBI</h1>
<p className="font-label-md text-label-md text-on-tertiary-fixed-variant opacity-70">Tech Ecosystem</p>
</div>
<nav className="flex flex-col gap-base flex-grow">
<a className="flex items-center gap-base p-md text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-r-lg group" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span className="font-label-md text-label-md">Overview</span>
</a>
<a className="flex items-center gap-base p-md text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-r-lg group" href="#">
<span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span className="font-label-md text-label-md">Orders</span>
</a>
<a className="flex items-center gap-base p-md bg-primary/10 text-primary dark:text-primary-fixed-dim border-r-4 border-primary rounded-r-lg translate-x-1 duration-200" href="#">
{/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined" data-icon="verified_user">verified_user</span>
<span className="font-label-md text-label-md">Security</span>
</a>
<a className="flex items-center gap-base p-md text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-r-lg group" href="#">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
<span className="font-label-md text-label-md">Payments</span>
</a>
<a className="flex items-center gap-base p-md text-on-tertiary-fixed-variant hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-r-lg group" href="#">
<span className="material-symbols-outlined" data-icon="contact_support">contact_support</span>
<span className="font-label-md text-label-md">Support</span>
</a>
</nav>
<div className="mt-auto px-base">
<div className="p-base bg-surface-variant/10 rounded-lg">
<p className="font-label-sm text-label-sm text-primary">System Status: Optimal</p>
</div>
</div>
</aside>
{/* <!-- TopNavBar --> */}
<header className="fixed top-0 right-0 w-full md:w-[calc(100%-280px)] h-16 flex justify-between items-center px-gutter ml-auto bg-surface/85 backdrop-blur-xl border-b border-outline-variant/10 shadow-md shadow-on-surface/5 z-40">
<div className="flex items-center gap-md">
<span className="md:hidden material-symbols-outlined text-primary" data-icon="menu">menu</span>
<div className="relative hidden sm:block">
<span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline" data-icon="search">search</span>
<input className="pl-10 pr-4 py-2 bg-surface-container-low rounded-full border-none focus:ring-2 focus:ring-primary w-64 text-label-md font-label-md" placeholder="Search security settings..." type="text"/>
</div>
</div>
<div className="flex items-center gap-gutter">
<div className="flex items-center gap-md">
<button className="relative text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
<span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-surface"></span>
</button>
<button className="text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
</button>
</div>
<div className="h-8 w-8 rounded-full overflow-hidden bg-surface-container-highest">
<img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSXYfyUFAc8oWdqTVr9pJD-HgZVPs9TWFjcoaQY0cwU56g5hcDjZJgyb_e0bCnDnGxwQ5Rtvv9SaML0J4NMJc2-7ODx_gPNR7T2nMhV8mrnuADc1mtekBp1L5X2_2SITccRJgGgwl522xXix6FGBGkbxv81ZzevQ8XM5b8fBfnp7ZQzUF52RGRJ66Xt-hKYKD10ggpTr4p_T_ZvCrmnv-K4319O3lMN5HKany8kUJ4CsUNMIyYyrJ1ZKjTUHTxC40h0ObsV8aipdo"/>
</div>
</div>
</header>
{/* <!-- Main Content Canvas --> */}
<main className="pt-16 md:ml-[280px] p-gutter lg:p-xl">
<div className="max-w-6xl mx-auto">
{/* <!-- Header Section --> */}
<div className="mb-lg">
<h2 className="font-display-md text-display-md text-on-surface mb-xs">Security Settings</h2>
<p className="font-body-md text-body-md text-secondary">Manage your account security, active sessions, and login history.</p>
</div>
{/* <!-- Bento Grid Layout --> */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* <!-- Password Change Section --> */}
<section className="lg:col-span-7 glass-panel rounded-xl p-md shadow-sm">
<div className="flex items-center gap-base mb-lg">
<span className="material-symbols-outlined text-primary" data-icon="lock_reset">lock_reset</span>
<h3 className="font-headline-md text-headline-md">Change Password</h3>
</div>
<form className="space-y-base">
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Current Password</label>
<input className="w-full bg-surface-container-low border-none rounded-lg p-md focus:ring-2 focus:ring-primary" placeholder="••••••••••••" type="password"/>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-base">
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">New Password</label>
<input className="w-full bg-surface-container-low border-none rounded-lg p-md focus:ring-2 focus:ring-primary" placeholder="••••••••••••" type="password"/>
</div>
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant">Confirm New Password</label>
<input className="w-full bg-surface-container-low border-none rounded-lg p-md focus:ring-2 focus:ring-primary" placeholder="••••••••••••" type="password"/>
</div>
</div>
<div className="pt-md">
<button className="bg-primary text-on-primary font-label-md text-label-md px-lg py-md rounded-lg hover:bg-primary-container transition-colors shadow-md shadow-primary/20" type="submit">Update Password</button>
</div>
</form>
</section>
{/* <!-- 2FA Toggle Card --> */}
<section className="lg:col-span-5 glass-panel rounded-xl p-md shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-base">
<div className="flex items-center gap-base">
<span className="material-symbols-outlined text-primary" data-icon="vibration">vibration</span>
<h3 className="font-headline-md text-headline-md">Two-Factor Auth</h3>
</div>
<div className="relative inline-flex items-center cursor-pointer">
<input className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
</div>
</div>
<p className="font-body-md text-body-md text-secondary">Add an extra layer of security to your account by requiring a code from your mobile device.</p>
</div>
<div className="mt-lg p-md bg-primary-container/10 border border-primary/20 rounded-lg flex items-center gap-base">
<span className="material-symbols-outlined text-primary" data-icon="info">info</span>
<p className="font-label-sm text-label-sm text-on-primary-fixed-variant">Last updated on Oct 14, 2023</p>
</div>
</section>
{/* <!-- Active Sessions --> */}
<section className="lg:col-span-12 glass-panel rounded-xl p-md shadow-sm">
<div className="flex items-center justify-between mb-lg">
<div className="flex items-center gap-base">
<span className="material-symbols-outlined text-primary" data-icon="devices">devices</span>
<h3 className="font-headline-md text-headline-md">Active Sessions</h3>
</div>
<button className="text-error font-label-md text-label-md hover:underline decoration-2 underline-offset-4">Logout from all devices</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
{/* <!-- Session Card 1 --> */}
<div className="p-md rounded-xl border border-outline-variant/20 hover:border-primary/50 transition-colors group">
<div className="flex items-start justify-between mb-base">
<div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center group-hover:bg-primary/10 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" data-icon="laptop_mac">laptop_mac</span>
</div>
<span className="bg-primary/10 text-primary px-sm py-xs rounded-full font-label-sm text-label-sm">This Device</span>
</div>
<h4 className="font-headline-sm text-headline-sm mb-xs">MacBook Pro 16"</h4>
<p className="text-on-surface-variant font-label-md text-label-md mb-md">San Francisco, USA • Chrome</p>
<button className="w-full py-base border border-outline-variant/30 rounded-lg font-label-md text-label-md hover:bg-error/5 hover:text-error hover:border-error/20 transition-all">Logout</button>
</div>
{/* <!-- Session Card 2 --> */}
<div className="p-md rounded-xl border border-outline-variant/20 hover:border-primary/50 transition-colors group">
<div className="flex items-start justify-between mb-base">
<div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center group-hover:bg-primary/10 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" data-icon="smartphone">smartphone</span>
</div>
<span className="text-on-surface-variant/40 px-sm py-xs rounded-full font-label-sm text-label-sm">Last active: 2h ago</span>
</div>
<h4 className="font-headline-sm text-headline-sm mb-xs">iPhone 15 Pro</h4>
<p className="text-on-surface-variant font-label-md text-label-md mb-md">London, UK • TECHMOBI App</p>
<button className="w-full py-base border border-outline-variant/30 rounded-lg font-label-md text-label-md hover:bg-error/5 hover:text-error hover:border-error/20 transition-all">Logout</button>
</div>
{/* <!-- Session Card 3 --> */}
<div className="p-md rounded-xl border border-outline-variant/20 hover:border-primary/50 transition-colors group">
<div className="flex items-start justify-between mb-base">
<div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center group-hover:bg-primary/10 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" data-icon="tablet_mac">tablet_mac</span>
</div>
<span className="text-on-surface-variant/40 px-sm py-xs rounded-full font-label-sm text-label-sm">Last active: 1d ago</span>
</div>
<h4 className="font-headline-sm text-headline-sm mb-xs">iPad Air</h4>
<p className="text-on-surface-variant font-label-md text-label-md mb-md">Berlin, DE • Safari</p>
<button className="w-full py-base border border-outline-variant/30 rounded-lg font-label-md text-label-md hover:bg-error/5 hover:text-error hover:border-error/20 transition-all">Logout</button>
</div>
</div>
</section>
{/* <!-- Login History --> */}
<section className="lg:col-span-12 glass-panel rounded-xl p-md shadow-sm">
<div className="flex items-center gap-base mb-lg">
<span className="material-symbols-outlined text-primary" data-icon="history">history</span>
<h3 className="font-headline-md text-headline-md">Login History</h3>
</div>
<div className="overflow-x-auto">
<table className="w-full border-collapse">
<thead>
<tr className="text-left border-b border-outline-variant/10">
<th className="py-md font-label-md text-label-md text-on-surface-variant">Event</th>
<th className="py-md font-label-md text-label-md text-on-surface-variant">Device &amp; IP</th>
<th className="py-md font-label-md text-label-md text-on-surface-variant">Location</th>
<th className="py-md font-label-md text-label-md text-on-surface-variant">Date &amp; Time</th>
<th className="py-md font-label-md text-label-md text-on-surface-variant text-right">Status</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/5">
<tr className="hover:bg-surface-container-low transition-colors">
<td className="py-md font-label-md text-label-md font-medium">System Login</td>
<td className="py-md">
<div className="font-label-md text-label-md">Chrome / Windows 11</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">192.168.1.1</div>
</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">San Francisco, CA</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">Oct 24, 2023 09:12 AM</td>
<td className="py-md text-right"><span className="px-base py-xs bg-green-100 text-green-700 rounded-full font-label-sm text-label-sm">Successful</span></td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors">
<td className="py-md font-label-md text-label-md font-medium">Security Challenge</td>
<td className="py-md">
<div className="font-label-md text-label-md">TECHMOBI App / iOS</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">45.22.112.9</div>
</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">London, UK</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">Oct 23, 2023 04:45 PM</td>
<td className="py-md text-right"><span className="px-base py-xs bg-primary/10 text-primary rounded-full font-label-sm text-label-sm">2FA Verified</span></td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors">
<td className="py-md font-label-md text-label-md font-medium">Failed Attempt</td>
<td className="py-md">
<div className="font-label-md text-label-md">Unknown / Unknown</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">88.192.34.11</div>
</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">Moscow, RU</td>
<td className="py-md font-label-md text-label-md text-on-surface-variant">Oct 22, 2023 11:30 PM</td>
<td className="py-md text-right"><span className="px-base py-xs bg-error/10 text-error rounded-full font-label-sm text-label-sm">Blocked</span></td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
</div>
</main>
{/* <!-- Bottom Nav for Mobile --> */}
<nav className="md:hidden fixed bottom-0 left-0 w-full glass-panel h-16 flex items-center justify-around px-md border-t border-outline-variant/10 z-50">
<button className="flex flex-col items-center gap-xs text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span className="text-[10px] font-label-sm">Overview</span>
</button>
<button className="flex flex-col items-center gap-xs text-primary relative active-dot">
  {/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined" data-icon="verified_user">verified_user</span>
<span className="text-[10px] font-label-sm">Security</span>
</button>
<button className="flex flex-col items-center gap-xs text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
<span className="text-[10px] font-label-sm">Pay</span>
</button>
<button className="flex flex-col items-center gap-xs text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="support_agent">support_agent</span>
<span className="text-[10px] font-label-sm">Support</span>
</button>
</nav>
</div>
  )
}
