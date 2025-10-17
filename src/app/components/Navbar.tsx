import Image from "next/image";
import React from "react";
import ContactIcons from "./Contact";

const Navbar = () => {
  return (
    <nav className="relative flex items-center justify-between px-6 py-3 bg-transparent">
      {/* Logo on Left */}
      <div className="flex items-center">
        <Image src="/translation.png" alt="Logo" width={150} height={150} />
      </div>

      {/* Center Text */}
      <div className="absolute left-1/2 transform -translate-x-1/2 text-3xl text-[#A4EDF5] font-semibold">
        Text Translation
      </div>

      {/* Contact Icons on Right */}
      <div className="flex items-center space-x-4">
        <ContactIcons />
      </div>
    </nav>
  );
};

export default Navbar;
