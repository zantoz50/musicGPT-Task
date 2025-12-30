"use client";

import { motion } from "framer-motion";
import { ExploreIcon } from "../icons/explore";
import { HomeIcon } from "../icons/home";
import { LikeIcon } from "../icons/like";
import { Logo } from "../icons/logo";
import { ProfileIcon } from "../icons/profile";
import { SearchIcon, SearchKIcon, SearchShape } from "../icons/search";
import { StarD } from "../icons/stars";
import { SideNavItem } from "./SideNavItem";
import { usePathname } from "next/navigation";

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-neutral-900 to-black border-r border-neutral-800 px-4 py-5 flex flex-col">
      {/* Logo */}
      <div className="mb-6 text-lg font-semibold text-white flex gap-2">
        <Logo /> MusicGPT{" "}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        {/* Left icon */}
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />

        <input
          placeholder="Search"
          className="w-full rounded-[16px] bg-neutral-800 py-2 pl-10 pr-10 text-sm text-white placeholder-neutral-500 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Right icon */}
        <div className="absolute right-3 top-1/2 flex items-center gap-1 -translate-y-1/2">
          <SearchShape />
          <SearchKIcon className="h-4 w-4 text-neutral-400 text-[12px]" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1">
        <SideNavItem
          href="/"
          label="Home"
          active={pathname === "/"}
          icon={<HomeIcon />}
        />
        <SideNavItem
          href="/create"
          label="Create"
          active={pathname === "/create"}
          icon={<StarD />}
        />
        <SideNavItem
          href="/explore"
          label="Explore"
          active={pathname === "/explore"}
          icon={<ExploreIcon />}
        />
      </nav>

      {/* Library */}
      <div className="mt-8">
        <p className="mb-2 text-xs uppercase tracking-wide text-neutral-500">
          Library
        </p>
        <SideNavItem href="/profile" label="Profile" icon={<ProfileIcon />} />
        <SideNavItem href="/liked" label="Liked" icon={<LikeIcon />} />
        <SideNavItem href="/playlist" label="+ New playlist" />
      </div>

      {/* Footer — flex pushes this to bottom */}
      <div className="mt-auto">
        {/* Model v6 Pro Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-3 px-3 py-3 rounded-xl bg-gradient-to-r from-purple-700 via-pink-500 to-orange-500 text-white"
        >
          <p className="font-semibold text-[11px] leading-tight mb-1">
            Model v6 Pro is here!
          </p>
          <p className="text-[10px] text-white/80 leading-tight">
            Pushing boundaries to the world&apos;s best AI music model
          </p>
        </motion.div>

        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-neutral-500 pb-4"
        >
          <a href="#" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Affiliate
          </a>
          <a href="#" className="hover:text-white transition-colors">
            API
          </a>
          <a href="#" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <span className="ml-auto">US EN ▼</span>
        </motion.div>
      </div>
    </aside>
  );
}
