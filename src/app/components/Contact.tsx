"use client";

import React from "react";
import Link from "next/link";
import {
  IoMailOutline,
  IoCallOutline,
  IoLogoWhatsapp,
  IoLogoLinkedin,
  IoLogoTwitter,
  IoLogoInstagram,
  IoLogoGithub,
} from "react-icons/io5";

const ContactIcons = () => {
  const icons = [
    {
      icon: <IoMailOutline />,
      href: "mailto:example@email.com",
      label: "Email",
    },
    {
      icon: <IoCallOutline />,
      href: "tel:+1234567890",
      label: "Phone",
    },
    {
      icon: <IoLogoWhatsapp />,
      href: "https://wa.me/1234567890",
      label: "WhatsApp",
    },
    {
      icon: <IoLogoLinkedin />,
      href: "https://linkedin.com/in/yourprofile",
      label: "LinkedIn",
    },
    {
      icon: <IoLogoTwitter />,
      href: "https://twitter.com/yourprofile",
      label: "Twitter",
    },
    {
      icon: <IoLogoInstagram />,
      href: "https://instagram.com/yourprofile",
      label: "Instagram",
    },
    {
      icon: <IoLogoGithub />,
      href: "https://github.com/yourprofile",
      label: "GitHub",
    },
  ];

  return (
    <div className="flex space-x-4 text-[#0B7285] text-2xl">
      {icons.map((item, index) => (
        <Link
          key={index}
          href={item.href}
          target="_blank"
          aria-label={item.label}
          className="hover:text-[#1098AD] hover:scale-110 transition"
        >
          {item.icon}
        </Link>
      ))}
    </div>
  );
};

export default ContactIcons;
