import Link from "next/link";
import { usePathname } from "next/navigation";

export  function useActiveLink() {
    const pathname = usePathname();
    const isActive= (href: string) => { return  href === pathname; }
    return { isActive };
}