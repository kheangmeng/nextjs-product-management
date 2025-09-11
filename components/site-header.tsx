import Link from 'next/link'
import { Atom, Menu } from "lucide-react"
import { Button } from '@/components/ui/button'

export function SiteHeader() {
  return (
    <header className="border-grid sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-wrapper">
        <div className="container flex h-14 items-center gap-2 md:gap-4">
          Home
          About
          Contact
          <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
            <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
              <Menu className="h-8 w-8" />
            </div>
            <nav className="flex items-center gap-0.5">
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="h-8 w-8 px-0"
              >
                <Link
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Atom className="h-8 w-8" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
