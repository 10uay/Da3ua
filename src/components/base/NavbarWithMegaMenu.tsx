import { ZapIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Link, useLocation } from "react-router-dom"
import { useUserStore } from "@/zustand/userStore"
import { useTranslation } from 'react-i18next';
import { AnimatedThemeToggler } from "../magicui/animated-theme-toggler"
import ToggleLang from "./ToggleLang"
import AuthButton from "./AuthButton"

const navigationLinksBeforSigned = [
  { href: "/client", label: "client", icon: ZapIcon },
  { href: "/pricing", label: "pricing", icon: ZapIcon },
  { href: "/about-us", label: "about_us", icon: ZapIcon },
  { href: "/contact-us", label: "contact_us", icon: ZapIcon },
  { href: "/faq", label: "faq", icon: ZapIcon },
]
const navigationLinksAfterSigned = [
  { href: "/certificates", label: "certificates", icon: ZapIcon },
  { href: "/followers", label: "followers", icon: ZapIcon },
  { href: "/client", label: "client", icon: ZapIcon },
  { href: "/documents", label: "documents", icon: ZapIcon },
  { href: "/pricing", label: "pricing", icon: ZapIcon },
  { href: "/orders", label: "orders", icon: ZapIcon },
  // { href: "/about-us", label: "about_us", icon: ZapIcon },
  // { href: "/contact-us", label: "contact_us", icon: ZapIcon },
  // { href: "/faq", label: "faq", icon: ZapIcon },
]

export default function Component() {
  const { currentUser } = useUserStore()
  const location = useLocation();
  const { t } = useTranslation();
  const lang = localStorage.getItem('lang')

  const navigationLinks = currentUser
    ? navigationLinksAfterSigned
    : navigationLinksBeforSigned;

  return (
    <header className="w-full border rounded-xl sm:mt-2 mt-1 px-3 md:px-6 max-w-screen-xl">
      <div className="flex h-14 items-center justify-between gap-8">
        {/* Left side */}
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              loading="lazy"
              src="/images/full-dawoh.png"
              alt="dawoh"
              className="lg:w-18 w-14"
            />
          </Link>
        </div>

        {/* Middle area */}
        <NavigationMenu className="max-lg:hidden flex-1" dir={lang === 'ar' ? 'rtl' : "ltr"}>
          <NavigationMenuList className="gap-2">
            {navigationLinks.map((link, index) => {
              const isActive = location.pathname === link.href;

              return (
                <NavigationMenuItem key={index}>
                  <NavigationMenuLink
                    active={isActive}
                    asChild
                    className="text-foreground hover:text-primary text-md flex-row items-center gap-2 py-1.5 px-4 font-medium whitespace-nowrap"
                  >
                    <Link to={link.href}>
                      <span className={`capitalize ${isActive && 'text-main-color'}`}>
                        {t(`common.${link.label}`)}
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right side */}
        <div className="flex items-center justify-center md:gap-4 gap-1">
          {/* Theme toggle */}
          <AnimatedThemeToggler className="cursor-pointer rounded-full " />

          {/* Toggle Language */}
          <ToggleLang />

          {/* Auth Btn */}
          <AuthButton />
        </div>

        {/* Mobile menu trigger */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              className="group size-10 lg:hidden"
              variant="ghost"
              size="icon"
            >
              <svg
                className="pointer-events-none !w-6 !h-6"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 12L20 12"
                  className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                />
                <path
                  d="M4 12H20"
                  className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                />
                <path
                  d="M4 12H20"
                  className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                />
              </svg>
            </Button>
          </PopoverTrigger>

          <PopoverContent align="start" className="p-1 lg:hidden mt-2 mx-3">
            <NavigationMenu className="max-w-none *:w-full">
              <NavigationMenuList className="flex-col items-start gap-1 md:gap-2">
                {navigationLinks.map((link, index) => {
                  const Icon = link.icon
                  const isActive = location.pathname === link.href;

                  return (
                    <NavigationMenuItem key={index} className="w-full">
                      <NavigationMenuLink
                        asChild
                        className="flex-row items-center gap-2 py-1.5 text-md"
                        active={isActive}
                      // Add onClick to close the popover after click
                      onClick={(e) => {
                        // Find the closest popover element (shadcn's Popover uses aria-controls to target panel)
                        // Simulate click outside to close
                        const popoverRoot = (e.target as HTMLElement).closest('[data-state="open"]');
                        if (popoverRoot) {
                          // Find the trigger button to close the popover
                          const trigger = document.querySelector('[aria-controls]');
                          if (trigger instanceof HTMLElement) {
                            trigger.click();
                          }
                        }
                      }}
                      >
                        <Link to={link.href}>
                          <Icon
                            size={16}
                            className={`text-muted-foreground/80 ${isActive && '!text-main-color'}`}
                            aria-hidden="true"
                          />

                          <span className={`capitalize ${isActive && 'text-main-color'}`}>
                            {t(`common.${link.label}`)}
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  )
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </PopoverContent>
        </Popover>
      </div>
    </header >
  )
}
