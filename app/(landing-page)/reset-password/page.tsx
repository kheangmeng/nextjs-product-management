import Link from 'next/link'

export default function ResetPassword() {
  return (
    <div className="bg-surface text-on-surface font-body-md selection:bg-primary-fixed selection:text-on-primary-fixed">
{/* <!-- TopNavBar (Shell Visibility: Relevant) --> */}
<nav className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_20px_40px_rgba(18,18,18,0.04)]">
<div className="flex justify-between items-center px-gutter max-w-screen-2xl mx-auto h-20">
<div className="font-display-md text-display-md font-bold tracking-tighter text-on-surface">TECHMOBI</div>
<div className="hidden md:flex items-center gap-lg">
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Smartphones</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Laptops</a>
<a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Audio</a>
</div>
<div className="flex items-center gap-md">
<button className="material-symbols-outlined text-primary scale-105 transition-transform duration-200" data-icon="person">person</button>
<button className="material-symbols-outlined text-primary scale-105 transition-transform duration-200" data-icon="shopping_cart">shopping_cart</button>
</div>
</div>
</nav>
{/* <!-- Main Canvas --> */}
<main className="min-h-screen pt-xl flex flex-col items-center justify-center px-gutter bg-surface">
{/* <!-- Hero Background Element (Visual Only) --> */}
<div className="absolute inset-0 -z-10 overflow-hidden">
<div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-fixed-dim/20 blur-[120px] rounded-full"></div>
<div className="absolute bottom-[0%] right-[0%] w-[30%] h-[30%] bg-surface-container-highest/50 blur-[100px] rounded-full"></div>
</div>
{/* <!-- Reset Password Card --> */}
<section className="w-full max-w-[480px] bg-surface-container-lowest p-lg md:p-xl rounded-xl shadow-[0_20px_40px_rgba(18,18,18,0.04)] border border-white/10 relative overflow-hidden">
{/* <!-- Security Icon Header --> */}
<div className="flex flex-col items-center mb-lg">
<div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-md shadow-sm">
<span className="material-symbols-outlined text-primary text-[32px]" data-icon="lock_reset">lock_reset</span>
</div>
<h1 className="font-display-md text-display-md text-on-surface text-center mb-xs">Reset Password</h1>
<p className="font-body-md text-body-md text-on-surface-variant text-center max-w-[320px]">Choose a secure password for your TECHMOBI account to continue.</p>
</div>
{/* <!-- Reset Form --> */}
<form className="space-y-md">
{/* <!-- New Password Field --> */}
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant ml-xs" htmlFor="new-password">New Password</label>
<div className="relative group">
<input className="w-full h-14 px-md bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary transition-all duration-300 placeholder:text-outline-variant text-on-surface font-body-md" id="new-password" placeholder="Min. 8 characters" type="password"/>
<span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-outline-variant cursor-pointer hover:text-primary transition-colors" data-icon="visibility">visibility</span>
</div>
{/* <!-- Validation State Indicator --> */}
<div className="flex gap-xs mt-xs px-xs">
<div className="h-1 flex-1 rounded-full bg-primary"></div>
<div className="h-1 flex-1 rounded-full bg-primary"></div>
<div className="h-1 flex-1 rounded-full bg-primary"></div>
<div className="h-1 flex-1 rounded-full bg-surface-container-high"></div>
</div>
<p className="text-label-sm font-label-sm text-primary flex items-center gap-xs ml-xs mt-xs">
  {/* style="font-variation-settings: 'FILL' 1;" */}
<span className="material-symbols-outlined text-[14px]" data-icon="check_circle" data-weight="fill">check_circle</span>
            Strong password
          </p>
</div>
{/* <!-- Confirm Password Field --> */}
<div className="space-y-xs">
<label className="font-label-md text-label-md text-on-surface-variant ml-xs" htmlFor="confirm-password">Confirm New Password</label>
<div className="relative">
<input className="w-full h-14 px-md bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary transition-all duration-300 placeholder:text-outline-variant text-on-surface font-body-md" id="confirm-password" placeholder="Repeat your password" type="password"/>
</div>
</div>
{/* <!-- Requirement List (Tech Detail Style) --> */}
<div className="bg-surface-container-low p-md rounded-lg space-y-sm">
<p className="font-label-md text-label-md text-on-surface font-bold">Password requirements:</p>
<ul className="space-y-xs">
<li className="flex items-center gap-sm text-label-sm font-label-sm text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-primary" data-icon="done">done</span>
              At least 8 characters long
            </li>
<li className="flex items-center gap-sm text-label-sm font-label-sm text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-primary" data-icon="done">done</span>
              One uppercase and one number
            </li>
<li className="flex items-center gap-sm text-label-sm font-label-sm text-on-surface-variant">
  {/* style="font-variation-settings: 'FILL' 1; font-size: 6px;" */}
<span className="material-symbols-outlined text-[16px] text-outline-variant" data-icon="circle" data-weight="fill">circle</span>
              One special character (e.g. @, #, $)
            </li>
</ul>
</div>
{/* <!-- Action Button --> */}
<button className="w-full h-14 bg-primary text-on-primary font-label-md text-label-md rounded-lg shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-md" type="submit">
          Update Password
        </button>
<Link href={'/login'}>
  <button className="w-full h-14 border border-outline-variant text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-high transition-all duration-300" type="button">
    Cancel &amp; Back to Login
  </button>
</Link>
</form>
{/* <!-- Security Trust Badge --> */}
<div className="mt-lg flex items-center justify-center gap-sm pt-md border-t border-surface-container">
<span className="material-symbols-outlined text-outline text-[18px]" data-icon="verified_user">verified_user</span>
<span className="text-label-sm font-label-sm text-outline">End-to-end encrypted security</span>
</div>
</section>
{/* <!-- Side Imagery (Heroic Tech Minimalist Context) --> */}
<div className="mt-xl w-full max-w-screen-xl grid grid-cols-1 md:grid-cols-3 gap-md opacity-40">
<div className="h-40 rounded-xl overflow-hidden bg-white/50">
<img className="w-full h-full object-cover grayscale" data-alt="Close-up of a premium brushed aluminum tech device chassis under dramatic studio lighting, emphasizing precision engineering and clean lines. The atmosphere is professional and innovative, using a cool blue and silver color palette to convey high-end manufacturing quality and reliability." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSiZRfZtLumLi9DEmhcjMJD497SEjK5gYfJlBfh1rPBoJNsEv2nqk-Ohp8ZIX0L4hxDHH1WCip36rtMgEHt4vTsf6G7Ozj1GkBdcFUTCTaJ3j2xphOmOybWsdrgzYY7pZmYJ0qjrRF7NeatDmPmw3O-JcWVKObze-ZjpA51nhatLfkMnlOWC0nQ5lwEanvCUKe05IxKbJbpFFcRkDMtdbfENzZ3tjuV5Nh9m7ZMWdQK5S0ur5-AcMU_vdoXe07NRBMgfA-eaI0Ufc"/>
</div>
<div className="h-40 rounded-xl overflow-hidden bg-white/50">
<img className="w-full h-full object-cover grayscale" data-alt="A sophisticated abstract visualization of data encryption featuring floating geometric prisms and glowing blue nodes on a deep charcoal background. The composition uses heroic lighting to create a sense of depth and modern security, perfectly aligned with a premium technology brand's visual identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJl-_Afs4_JssgpxzvCON4L4PS1mbbrL7j3Z2fd4Po0Br02eGW5iT180-CE9ltpztFIGLSrVZI9skgQbdr98vb5yGF430oG9s4Lta_J_XuK0_RIbHYX4Ghiw8zmOTwe0NBLthU764A5DIZbWhBIwwe1sPMdHU58V_3n2p_JAQzD3PmFbuFQKpuvLYWmXH3aQLGmF_26NphaFkBozwbj-M-qfDIVK7dXDB4faG-kVbaEhLhT3P4Kv2KEIfiH7GCkKwTbLoMZmlHMEc"/>
</div>
<div className="h-40 rounded-xl overflow-hidden bg-white/50">
<img className="w-full h-full object-cover grayscale" data-alt="A clean, minimalist workspace featuring high-end hardware with a focus on tactile buttons and sleek interfaces. The lighting is bright and even, creating a light-mode aesthetic that suggests transparency, ease of use, and professional standards for a global technology enterprise." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqlb8Wx0PHsiB8XcQlgtToNPwJlllhdHUk44m4bTs0Kq1MAaHAkXY8jUKyf8URneHjpkl2YrvKaa2KmmIlg_fznELCRkBf564qYukrc-E6iBp3DC-skJ9T3zzGbk1FB4yDrDu1WCzteXxIf_RdSQMX-QwM_wwa8IyP6c5PNULnnVTIYYjRmu7zR_3UCFnSl7pSv02-IHU6m7eQY5Ktk4ebSMs__uXcUIxWjsgjaO1Wd3WHFsAjngmrjdFRmnEpblJSRYKMQnZuWHs"/>
</div>
</div>
</main>
{/* <!-- Footer --> */}
<footer className="w-full py-xl mt-xl bg-inverse-surface">
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-md px-gutter max-w-screen-2xl mx-auto">
<div className="col-span-2">
<div className="font-display-md text-display-md text-on-primary mb-sm">TECHMOBI</div>
<p className="text-tertiary-fixed-dim font-label-md text-label-md mb-md">Precision Engineered Hardware. 2024.</p>
</div>
<div className="flex flex-col gap-sm">
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">About Us</a>
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Support</a>
</div>
<div className="flex flex-col gap-sm">
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Terms of Service</a>
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Privacy Policy</a>
</div>
<div className="flex flex-col gap-sm">
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Track Order</a>
<a className="text-tertiary-fixed-dim hover:text-primary-fixed-dim transition-colors font-label-md text-label-md" href="#">Store Locator</a>
</div>
<div className="col-span-full pt-lg border-t border-white/10 mt-md">
<p className="text-tertiary-fixed-dim font-label-md text-label-md opacity-80">© 2024 TECHMOBI. Precision Engineered.</p>
</div>
</div>
</footer>
</div>
  )
}
