'use client'

import Link from "next/link"

export default function Navbar() {

    const navLinks = [
        {'name': 'Home', 'href': '/'},
        {'name': 'Vehicles', 'href': '/vehicles-listing'},
        {'name': 'Details', 'href': '/vehicle-details'},
        {'name': 'About', 'href': '/about'},
        {'name': 'Contact', 'href': '/contact'},
    ]

    return (
      <nav className="bg-white/10 shadow backdrop-blur-md border-b border-gray-200 flex flex-row justify-between items-center p-5">
        <Link href="/" className="text-gray-800 hover:text-blue-500">
          <div className="text-xl font-bold">
            L-E-<span className="text-gray-500 text-[1.8em]">G-O</span>
          </div>
        </Link>
        <ul className="flex flex-row gap-4 items-center p-4 cursor-pointer">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-gray-800 hover:text-blue-500"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
}
