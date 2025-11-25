import XMark from "~/client/common/components/icons/XMark";
import Bars from "~/client/common/components/icons/Bars";
import { useState } from "react";
import {Link, useLocation} from "react-router";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { pathname } = useLocation();
    const navItems = [
        { id: 1, text: "Contact us", to: "/contact-us" },
    ];

    return (
        <nav className="bg-black text-white">
            <div className="mx-auto flex items-center justify-between px-6">
                {/* Logo */}
                <Link
                    to="/"
                    className="cursor-pointer flex items-center"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <img
                        className="h-[96px] w-auto"
                        alt="Logo"
                        width="280"
                        height="250"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navItems.map((navItem) => (
                        <Link
                            className={`hover:text-gray-300 transition-colors ${
                                pathname === navItem.to ? "border-b-2 border-white" : ""
                            }`}
                            key={navItem.id}
                            to={navItem.to}
                        >
                            {navItem.text}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="relative flex h-12 w-12 items-center justify-center rounded-full md:hidden"
                    aria-label="Toggle menu"
                >
                    <div className="relative h-6 w-6">
                        {/* Bars icon - visible when menu closed */}
                        <div
                            className={`absolute inset-0 transition-all duration-300 ${
                                isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                            }`}
                        >
                            <Bars />
                        </div>
                        {/* XMark icon - visible when menu open */}
                        <div
                            className={`absolute inset-0 transition-all duration-300 ${
                                isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                            }`}
                        >
                            <XMark />
                        </div>
                    </div>
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
                    isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="overflow-hidden">
                    <div
                        className={`bg-black px-6 py-8 transition-opacity duration-300 ${
                            isMenuOpen ? "opacity-100" : "opacity-0"
                        }`}
                    >
                        <div className="flex flex-col gap-6">
                            {navItems.map((navItem) => (
                                <Link
                                    className="cursor-pointer text-2xl hover:text-gray-300 transition-colors"
                                    key={navItem.id}
                                    to={navItem.to}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                  <span
                      className={`${
                          pathname === navItem.to ? "border-b-2 border-white" : ""
                      }`}
                  >
                    {navItem.text}
                  </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
