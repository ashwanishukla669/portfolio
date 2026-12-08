"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Sidebar } from "@/app/components/Sidebar"

const MobileNavbar = () => {

    const [open, setOpen] = useState(false);

    // While the drawer is open: lock page scroll (on <html>), close on Escape,
    // and close if the screen grows to desktop width (sidebar takes over).
    useEffect(() => {
        if (!open) return;

        const html = document.documentElement;
        const previousOverflow = html.style.overflow;
        html.style.overflow = "hidden";

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };

        const desktop = window.matchMedia("(min-width: 1024px)");
        const onChange = () => {
            if (desktop.matches) setOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);
        desktop.addEventListener("change", onChange);

        return () => {
            html.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            desktop.removeEventListener("change", onChange);
        };
    }, [open]);

    return (
        <>
            {/* Top Navbar */}

            <div className="lg:hidden fixed top-0 w-full h-[70px] bg-[#020617] border-b border-gray-800 z-50 px-4 flex items-center">

                {/* Hamburger */}
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={open}
                    aria-controls="mobile-drawer"
                    className="-ml-2 p-2"
                >
                    <Menu className="text-white" size={28} />
                </button>

                {/* Logo Name */}

                <p className="absolute left-1/2 -translate-x-1/2 text-white font-bold text-xl">
                    Ashwani Shukla
                </p>

                {/* Overlay */}

                {open && (
                    <div
                        className="fixed inset-0 bg-black/50 z-50" onClick={() => setOpen(false)}
                    />
                )}

                {/* Sidebar Drawer */}
                <div
                    id="mobile-drawer"
                    inert={!open}
                    className={`fixed top-0 left-0 flex h-full w-[280px] flex-col bg-[#020617] z-50 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
                >

                    {/* Close Button */}
                    <div className="flex shrink-0 justify-end p-4">

                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close menu"
                            className="-m-2 p-2"
                        >
                            <X className="text-white" size={28} />
                        </button>

                    </div>

                    <Sidebar closeDrawer={() => setOpen(false)} />

                </div>

            </div>
        </>
    )
}

export default MobileNavbar