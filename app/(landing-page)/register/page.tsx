export default function Register() {
  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden">
{/* <!-- Registration Page Container --> */}
<main className="min-h-screen flex items-center justify-center lg:p-lg">
{/* <!-- Split Screen / Centered Card Layout --> */}
<div className="flex w-full max-w-screen-2xl bg-surface-container-lowest rounded-xl shadow-ambient overflow-hidden min-h-[800px]">
{/* <!-- Left Side: Hero Image (Hidden on Mobile) --> */}
<div className="hidden lg:flex lg:w-1/2 relative bg-inverse-surface overflow-hidden">
<div className="absolute inset-0 z-0">
<img alt="Tech Innovation" className="w-full h-full object-cover opacity-60" data-alt="A professional, high-end close-up of premium circuit board architecture with glowing blue fiber optic cables weaving through minimalist metallic components. The lighting is heroic and cinematic, emphasizing a sense of precision engineering and future-forward innovation. Deep charcoal shadows contrast with vibrant electric blue highlights, creating a sophisticated tech-premium aesthetic. The overall mood is cold, focused, and exceptionally reliable." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmwTf5DkZzJszrTNdmA3bteuQs9_aGsyaAiBquxAK6Yc6HN-xQZV866hlqIU2kQelZzv008QADv6z7pAKFvboBC_bDUT1wUbZMcgD9GiGXfVhBSu-OEjrTNc00VlJfKE_2Yfn2bXDSm-KsKzpXlgQZWxnbbOHqnds1fhRLItd0cBGc1oYx3Efl9Qom-azxlZs-lP4GkkXzAXIHMOSkMCD5wqbJwEjS4rQ8ht5i2pow9V82OJ_XM8RX9xem1_6UBcNdyh9M1qNOyk0"/>
</div>
<div className="relative z-10 p-xl flex flex-col justify-end text-on-primary">
<h2 className="font-display-md text-display-md mb-md tracking-tighter">Precision. Innovation. Connectivity.</h2>
<p className="font-body-lg text-body-lg text-surface-variant max-w-md">Join the TECHMOBI ecosystem and experience the next generation of industrial design and hardware performance.</p>
</div>
</div>
{/* <!-- Right Side: Registration Form --> */}
<div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-md lg:p-xl bg-surface-container-lowest">
<div className="w-full">
{/* <!-- Logo & Header --> */}
<div className="mb-lg">
<h1 className="font-display-md text-display-md font-bold tracking-tighter text-primary mb-xs">TECHMOBI</h1>
<p className="font-headline-md text-headline-md text-on-surface-variant">Create your account</p>
</div>
{/* <!-- Registration Form --> */}
<form className="space-y-md">
{/* <!-- Full Name --> */}
<div className="flex flex-col gap-xs">
<label className="font-label-md text-label-md text-on-surface-variant" htmlFor="full_name">Full Name</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-base top-1/2 -translate-y-1/2 text-outline" data-icon="person">person</span>
<input className="w-full pl-lg pr-base py-sm bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all font-body-md" id="full_name" placeholder="Enter your full name" type="text"/>
</div>
</div>
{/* <!-- Email Address --> */}
<div className="flex flex-col gap-xs">
<label className="font-label-md text-label-md text-on-surface-variant" htmlFor="email">Email Address</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-base top-1/2 -translate-y-1/2 text-outline" data-icon="mail">mail</span>
<input className="w-full pl-lg pr-base py-sm bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all font-body-md" id="email" placeholder="name@company.com" type="email"/>
</div>
</div>
{/* <!-- Password --> */}
<div className="flex flex-col gap-xs">
<label className="font-label-md text-label-md text-on-surface-variant" htmlFor="password">Password</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-base top-1/2 -translate-y-1/2 text-outline" data-icon="lock">lock</span>
<input className="w-full pl-lg pr-base py-sm bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all font-body-md" id="password" placeholder="••••••••" type="password"/>
</div>
{/* <!-- Strength Indicator --> */}
<div className="mt-xs">
<div className="flex gap-xs h-1 w-full">
<div className="flex-1 bg-primary rounded-full"></div>
<div className="flex-1 bg-primary rounded-full"></div>
<div className="flex-1 bg-surface-container-high rounded-full"></div>
<div className="flex-1 bg-surface-container-high rounded-full"></div>
</div>
<span className="text-label-sm font-label-sm text-primary mt-xs inline-block">Strength: Medium</span>
</div>
</div>
{/* <!-- Confirm Password --> */}
<div className="flex flex-col gap-xs">
<label className="font-label-md text-label-md text-on-surface-variant" htmlFor="confirm_password">Confirm Password</label>
<div className="relative">
<span className="material-symbols-outlined absolute left-base top-1/2 -translate-y-1/2 text-outline" data-icon="verified_user">verified_user</span>
<input className="w-full pl-lg pr-base py-sm bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all font-body-md" id="confirm_password" placeholder="••••••••" type="password"/>
</div>
</div>
{/* <!-- Terms and Conditions --> */}
<div className="flex items-start gap-sm mt-md">
<div className="flex items-center h-5">
<input className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary bg-surface-container-low" id="terms" type="checkbox"/>
</div>
<label className="font-label-md text-label-md text-on-surface-variant leading-tight" htmlFor="terms">
                I agree to the <a className="text-primary hover:underline" href="#">Terms of Service</a> and <a className="text-primary hover:underline" href="#">Privacy Policy</a>.
              </label>
</div>
{/* <!-- Primary Action --> */}
<button className="w-full bg-primary text-on-primary py-sm px-md rounded-lg font-headline-md hover:brightness-110 active:scale-[0.98] transition-all flex justify-center items-center gap-sm mt-md" type="submit">
<span>Create Account</span>
<span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
{/* <!-- Login Redirect --> */}
<div className="text-center mt-lg pt-md border-t border-surface-container-high">
<p className="font-label-md text-label-md text-on-surface-variant">
                Already have an account?
                <a className="text-primary font-bold hover:underline ml-xs" href="#">Log In</a>
</p>
</div>
</form>
{/* <!-- Social Registration Option (Tech Premium Style) --> */}
<div className="mt-lg">
<div className="relative flex py-md items-center">
<div className="flex-grow border-t border-surface-container-high"></div>
<span className="flex-shrink mx-md text-label-sm font-label-sm text-outline uppercase tracking-widest">Or continue with</span>
<div className="flex-grow border-t border-surface-container-high"></div>
</div>
<div className="grid grid-cols-2 gap-sm">
<button className="flex items-center justify-center gap-sm px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container-low transition-colors">
<svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
                Google
              </button>
<button className="flex items-center justify-center gap-sm px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container-low transition-colors"><svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
</svg>
Facebook</button>
</div>
</div>
</div>
</div>
</div>
</main>
{/* <!-- Secondary Footer Component (Suppressed version) --> */}
<footer className="w-full py-md px-gutter flex flex-col md:flex-row justify-between items-center gap-sm">
<span className="font-label-sm text-label-sm text-outline">© 2024 TECHMOBI. Precision Engineered.</span>
<div className="flex gap-md">
<a className="font-label-sm text-label-sm text-outline hover:text-primary transition-colors" href="#">Support</a>
<a className="font-label-sm text-label-sm text-outline hover:text-primary transition-colors" href="#">Legal</a>
<a className="font-label-sm text-label-sm text-outline hover:text-primary transition-colors" href="#">Privacy</a>
</div>
</footer>
</div>
  )
}
