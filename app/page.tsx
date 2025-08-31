import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function App() {
  return (
    <div className="text-center">
      <header className="min-h-screen flex flex-col items-center justify-center bg-[#282c34] text-white text-[calc(10px+1vmin)]">
        <Image
          src="/logo.svg"
          className="h-[12vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
          alt="logo"
          width={200}
          height={200}
        />
        <p className="mb-4">Welcome to Next Product Management</p>
        <Link
          href={{
            pathname: "/admin/products",
            query: { skip: 1 },
          }}
          className="mb-4"
        >
          <Button size={'lg'}>Go to Product Page</Button>
        </Link>
      </header>
    </div>
  )
}
