'use client';
import { Button } from "@/components/ui/button";
import { useMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { useTablet } from "@/hooks/use-tablet";
import { TabletMenu } from "./tablet-menu";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
    const isMobile = useMobile();
    const isTablet = useTablet();
    const { data: session, status } = useSession();

    if (isMobile) {
        return (
            <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
                <MobileMenu />
            </div>
        );
    }

    if (isTablet) {
        return (
            <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
                <TabletMenu />
            </div>
        );
    }

    return (
        <div className="flex justify-between items-center px-10 py-4 fixed top-0 left-0 right-0 z-50 bg-transparent w-full">
            <Link href="/">
                <Image src="/logo.png" alt="logo" width={135} height={100} />
            </Link>
            <ul className="flex gap-12">
                <li><Link href="/" className="font-playfair text-sm text-white">Home</Link></li>
                <li><Link href="/menu" className="font-playfair text-sm text-white">Menu</Link></li>
                <li><Link href="/about" className="font-playfair text-sm text-white">About</Link></li>
                <li><Link href="/contact" className="font-playfair text-sm text-white">Contact</Link></li>
                <li><Link href="/users" className="font-playfair text-sm text-white">Our Team</Link></li>
                <li><Link href="/profile" className="font-playfair text-sm text-white">Profile</Link></li>
            </ul>
            {status === "authenticated" ? (
                <div className="flex items-center gap-3">
                    <span className="font-playfair text-sm text-white">{session.user?.name}</span>
                    <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
                        Выйти
                    </Button>
                </div>
            ) : (
                <Link href="/login">
                    <Button variant="outline">Войти</Button>
                </Link>
            )}
        </div>
    );
}
