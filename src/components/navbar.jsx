
import React, { useState, useEffect, useRef } from "react";
import Logo from "../../public/nellaimotors.jpeg";
import { CiMobile3, CiSettings } from "react-icons/ci";
import { LuBrainCircuit, LuCloudCog, LuMonitorCog } from "react-icons/lu";
import { FaPencilRuler } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { TbBrandSpeedtest } from "react-icons/tb";

const NavBar = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const dropdownRef = useRef(null);

    // Handle scroll effect to hide navbar
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > 50);
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);




    const toggleDropdown = (index) => {
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    // Handle escape key to close dropdown
    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.key === "Escape") {
                setActiveDropdown(null);
            }
        };

        document.addEventListener("keydown", handleEscKey);
        return () => document.removeEventListener("keydown", handleEscKey);
    }, []);

    // Navigation links with dropdowns
    const navLinks = [
        {
            title: "Home",
            path: "/",
        },
        {
            title: "Services",
            path: "/Service",
        },
        // {
        //     title: "Gallery",
        //     path: "/gallery",
        // },
        {
            title: "About Us",
            path: "/AboutUs"
        },
        {
            title: "Contact Us",
            path: "/Contactus"
        },
        {
            title: "Book Service",
            path: "/Appointment"
        },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 
                ${isScrolled ? "bg-[#010066] text-[#B8BFC6] shadow-md" : "bg-[#010066] text-[#B8BFC6]"}
                ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
        >
            <div className="  px-4">
                <div className="flex  lg:justify-start justify-between w-[95vw]  items-center h-16">
                    {/* Logo - moved significantly to the right */}
                    <div className="flex-shrink-0 ml-32 lg:!pl-15 hidden lg:block cursor-pointer ">
                        <a href="/"><img
                            src={Logo}
                            alt={`client-`}
                            className="w-fit h-[40px]"
                        />
                        </a>
                    </div>
                    <div className="flex-shrink-0 ml-32 md:!pt-5 !pt-3  !pl-10 lg:hidden block ">
                        <img
                            src={Logo}
                            alt={`client-`}
                            className="w-fit h-[40px]"
                        />
                    </div>

                    {/* Desktop Navigation - improved spacing */}
                    <div
                        className="hidden lg:flex !py-5 items-center justify-end gap-20 flex-1 pr-8"
                        ref={dropdownRef}
                    >
                        {navLinks.map((link, index) => (
                            <div
                                key={index}
                                className="relative"
                                onMouseEnter={() => link.dropdown && setActiveDropdown(index)}
                                onMouseLeave={() => {
                                    link.dropdown && setActiveDropdown(null);
                                }}
                            >
                                <a
                                    href={link.path}
                                    className="relative group flex items-center  text-[18px]  text-white
                                     hover:text-white hover:bg-clip-text transition-all duration-700 ease-in-out"
                                    style={{ letterSpacing: "0.10em" }}
                                >
                                    {link.title}
                                    {link.dropdown && (
                                        <span className="ml-1 text-xs inline-block text-black">
                                            ▾
                                        </span>
                                    )}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white   group-hover:w-full transition-all duration-300"></span>
                                </a>
                                {/* Dropdown Menu */}
                                {link.dropdown && (
                                    <DropdownMenu
                                        items={link.dropdown}
                                        isOpen={activeDropdown === index}
                                        isHorizontal={link.isHorizontal}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden  ">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-white "
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white rounded-b-lg shadow-lg">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-center w-full">
                                    <a
                                        href={link.path}
                                        className="block !px-3 !py-2 text-[16px]  font-syne text-black w-full"
                                        onClick={() => toggleDropdown(index)}
                                    >
                                        {link.title}
                                    </a>
                                    {link.dropdown && (
                                        <button
                                            onClick={() => toggleDropdown(index)}
                                            className="!px-3 !py-2 transition-transform duration-200"
                                            aria-expanded={activeDropdown === index}
                                        >
                                            <svg
                                                className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === index ? "transform rotate-180" : ""
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 9l-7 7-7-7"
                                                />
                                            </svg>
                                        </button>
                                    )}
                                </div>

                                {/* Mobile Dropdown - Accordion style */}
                                {link.dropdown && (
                                    <div
                                        className={`pl-4 overflow-hidden transition-all duration-300 ease-in-out ${activeDropdown === index
                                            ? "max-h-64 opacity-100"
                                            : activeDropdown == null
                                                ? "max-h-0 opacity-0 bg-red-900"
                                                : "max-h-0 opacity-0"
                                            }`}
                                    >
                                        {link.dropdown.map((item, idx) => (
                                            <a
                                                key={idx}
                                                href={item.path}
                                                className="block !px-3 !py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                                            >
                                                {item.title}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavBar;