import Link from "next/link";
import { useActiveLink } from "./navbar/use-active-link";
import { SidebarMenuSubButton } from "./ui/sidebar";

export function SideBarLink({ href, children }: { href: string; children: React.ReactNode }) {
    const { isActive } = useActiveLink();
    return (
        <SidebarMenuSubButton
            isActive={isActive(href)}
            render={<Link href={href} />}
        >
            {children}
        </SidebarMenuSubButton>
    );
}