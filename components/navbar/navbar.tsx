"use client";

import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { HouseIcon } from "@phosphor-icons/react";
import { useActiveLink } from "./use-active-link";

const components: { title: string; href: string; description: string; icon?: React.ReactNode }[] = [
  {
    title: "Home",
    href: "/",
    description: "Home page",
    icon: <HouseIcon size={16} />,
  },
  {
    title: "About",
    href: "/about",
    description: "About page",
  },
  {
    title: "Contact",
    href: "/contact",
    description: "Contact page",
  },
  {
    title: "Pricing",
    href: "/pricing",
    description: "Pricing page",
  },
];

export function Navbar(props: { className?: string }) {
  const { isActive } = useActiveLink();
  return (
    <NavigationMenu className={cn(props.className, "")}>
      <NavigationMenuList>
        {components.map((component) => (
          <NavigationMenuItem key={component.title}>
            <NavigationMenuLink
              className={navigationMenuTriggerStyle()}
              active={isActive(component.href)}
              render={<Link href={component.href}>{component.icon} {component.title}</Link>}
            />
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
