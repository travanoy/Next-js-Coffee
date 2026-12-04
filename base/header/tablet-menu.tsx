"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/users", label: "Our Team" },
  { href: "/profile", label: "Profile" },
];

export function TabletMenu() {
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline"><MenuIcon /></Button>} />
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="font-playfair text-2xl">Menu Tablet</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-1 flex-col gap-4 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-playfair text-lg"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 p-4">
          {status === "authenticated" ? (
            <>
              <p className="font-playfair text-sm">{session.user?.name}</p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/" });
                }}
              >
                Выйти
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              nativeButton={false}
              render={<Link href="/login" className="w-full" onClick={() => setOpen(false)} />}
            >
              Войти
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
