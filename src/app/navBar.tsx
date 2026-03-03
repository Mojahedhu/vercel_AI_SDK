"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useMemo } from "react";

type NavItem = {
  href: string;
  label: string;
};

const navLinks: readonly NavItem[] = [
  { href: "/ui/api-tool", label: "Api Tool" },
  { href: "/ui/chat", label: "Chat" },
  { href: "/ui/client-side-tools", label: "Client Tools" },
  { href: "/ui/completion", label: "Completion" },
  { href: "/ui/generate-image", label: "Generate Image" },
  { href: "/ui/generate-image-tool", label: "Image Tool" },
  { href: "/ui/generate-speech", label: "Speech" },
  { href: "/ui/mcp-tools", label: "MCP Tools" },
  { href: "/ui/message-metadata", label: "Metadata" },
  { href: "/ui/multi-model-chat", label: "Multi Model" },
  { href: "/ui/multiple-tools", label: "Multiple Tools" },
  { href: "/ui/provider-management", label: "Provider" },
  { href: "/ui/reasoning", label: "Reasoning" },
  { href: "/ui/stream", label: "Stream" },
  { href: "/ui/structured-array", label: "Structured Array" },
  { href: "/ui/structured-data", label: "Structured Data" },
  { href: "/ui/structured-enum", label: "Structured Enum" },
  { href: "/ui/tools", label: "Tools" },
  { href: "/ui/transcribe-audio", label: "Transcribe" },
  { href: "/ui/web-search-tool", label: "Web Search" },
] as const;

function NavBar() {
  const pathname = usePathname();

  // Memoize active calculation (prevents recalculating in map)
  const activePath = useMemo(() => pathname, [pathname]);

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md"
    >
      <ul className="flex flex-wrap gap-2 p-4">
        {navLinks.map((link) => {
          const isActive =
            activePath === link.href || activePath.startsWith(link.href + "/");

          return (
            <li key={link.href}>
              <NavLink link={link} isActive={isActive} />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

type NavLinkProps = {
  link: NavItem;
  isActive: boolean;
};

const NavLink = memo(({ link, isActive }: NavLinkProps) => {
  return (
    <Link
      href={link.href}
      aria-current={isActive ? "page" : undefined}
      className={`
        relative px-3 py-1.5 text-sm font-medium rounded-md
        transition-all duration-200
        ${
          isActive
            ? "text-white bg-black shadow-md"
            : "text-gray-700 bg-gray-100 hover:bg-gray-200 hover:text-black"
        }
      `}
    >
      {link.label}

      {/* Animated underline */}
      <span
        className={`
          absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300
          ${isActive ? "scale-x-100" : "group-hover:scale-x-100"}
        `}
      />
    </Link>
  );
});

NavLink.displayName = "NavLink";

export default NavBar;
