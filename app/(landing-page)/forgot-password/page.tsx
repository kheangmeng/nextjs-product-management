import Link from 'next/link'

export default function ForgotPassword() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
{/* <!-- Background Hero Visual Element --> */}
<div className="absolute inset-0 z-0">
<div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
<div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
</div>
{/* <!-- Main Recovery Container --> */}
<main className="relative z-10 w-full max-w-[440px] px-margin">
{/* <!-- Brand Header Section --> */}
<header className="text-center mb-lg">
<h1 className="font-display-md text-display-md font-bold tracking-tighter text-on-surface mb-xs">TECHMOBI</h1>
<p className="font-body-md text-body-md text-on-surface-variant">Precision recovery for your account.</p>
</header>
{/* <!-- Recovery Card --> */}
<div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0_20px_40px_rgba(18,18,18,0.04)] border border-white/10">
<div className="flex flex-col gap-md">
<div className="space-y-sm">
<h2 className="font-headline-lg text-headline-lg text-on-surface">Forgot Password?</h2>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Enter the email address associated with your TECHMOBI account. We will send a secure link to reset your credentials.
                    </p>
</div>
{/* <!-- Form Section --> */}
<form className="flex flex-col gap-md">
<div className="flex flex-col gap-xs">
<label className="font-label-md text-label-md text-on-surface-variant px-1" htmlFor="email">Email Address</label>
<input className="w-full h-14 px-md bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary text-on-surface font-body-md transition-all duration-300" id="email" placeholder="name@example.com" type="email"/>
</div>
<button className="w-full h-14 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-primary/20" type="submit">
                        Email Reset Link
                    </button>
</form>
{/* <!-- Navigation Action --> */}
<div className="flex justify-center pt-sm">
<Link className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="/login">
  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
  Back to Login
</Link>
</div>
</div>
</div>
{/* <!-- Security Badge --> */}
<div className="mt-lg flex items-center justify-center gap-sm opacity-60">
<div className="flex items-center gap-xs">
<span className="material-symbols-outlined text-[16px]">lock</span>
<span className="font-label-sm text-label-sm uppercase tracking-widest">End-to-End Encrypted</span>
</div>
</div>
</main>
{/* <!-- Visual Anchor Image --> */}
<div className="fixed right-xl bottom-xl hidden lg:block w-72 h-96 opacity-10">
<img alt="Security visualization" className="w-full h-full object-cover grayscale rounded-xl" data-alt="A high-tech digital security visualization featuring abstract nodes and glowing pathways in a minimalist environment. The aesthetic is clean and modern, using a monochrome palette of deep charcoals and whites with subtle blue light highlights. The composition is professional and evokes a sense of advanced technology and safety, aligning with a premium hardware brand's identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvEoPpNMmOFqIVGWCuCf4yP4cez74Cq5dEC6lfYGZavmhsJZe2G_8KG_FP4HCsKmQG1P7ZY30XiU-OrE2eSv-1OACuZQbD7ifc90Rx-nb1TofAJ5gZIZquF5DvdrIJfY194GX8MD4RL4Q3XbDslxtvbiYZG3eGmjtLOgTErqIiBdE0_IerGps2lPzly6LMysM0vTVV08Llpp_wjCdRTx48F4MaLP7x5SbWbMbROa1vNCBIVV9sOY42xcxLKOFSD1jfhzQo_lwxrzs"/>
</div>
{/* <!-- Footer Identity --> */}
<footer className="mt-xl py-lg w-full text-center border-t border-surface-container-high relative z-10">
<p className="font-label-md text-label-md text-on-surface-variant">
            © 2024 TECHMOBI. Precision Engineered.
        </p>
</footer>
</div>
  )
}
