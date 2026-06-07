"use client"

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navLinks } from "@/constants"
import Link from 'next/link'
import Image from 'next/image'
import { Show, UserButton } from '@clerk/nextjs'
import { usePathname } from "next/navigation"

const MobileNav = () => {
  const pathname = usePathname()

  return (
    <header className="header">
      <Link href="/" className="flex items-center gap-2 md:py-2">
        <Image
          src="/assets/images/logo-text.svg"
          alt="Logo"
          width={180}
          height={28}
          loading="eager"
          style={{ width: "auto", height: "auto" }}
        />
      </Link>
      <nav className="flex items-center gap-2">
        <Show when="signed-in">
          <UserButton />
          <Sheet>
            <SheetTrigger>
              <Image
                src="/assets/icons/menu.svg"
                alt="menu"
                width={32}
                height={32}
                className="cursor-pointer"
              />
            </SheetTrigger>
            <SheetContent className="sheet-content sm:w-64">
              <div className="flex flex-col gap-10">
                <Image
                  src="/assets/images/logo-text.svg"
                  alt="logo"
                  width={152}
                  height={23}
                  style={{ width: "auto", height: "auto" }}
                />

                <ul className="header-nav_elements">
                  {navLinks.map((link) => {
                    const isActive = link.route === pathname

                    return (
                      <li
                        className={`header-nav_element ${
                          isActive ? 'gradient-text' : 'text-gray-700'
                        }`}
                        key={link.route}
                      >
                        <Link className="header-nav_link" href={link.route}>
                          <Image
                            src={link.icon}
                            alt="logo"
                            width={24}
                            height={24}
                          />
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </SheetContent>
          </Sheet>
        </Show>
        <Show when="signed-out">
          <Link href="/sign-in" className="button bg-purple-gradient bg-cover">
            Login
          </Link>
        </Show>
      </nav>
    </header>
  )
}

export default MobileNav
