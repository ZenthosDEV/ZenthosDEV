'use client'

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { UilDiscord } from '../icons/UilDiscord';
import { UilGithub } from '../icons/UilGitub';
import { UilTwitter } from '../icons/UilTwitter';
import { UilWhatsapp } from '../icons/UilWhatsapp';
import { UilYoutube } from '../icons/UilYoutube';
import UilBrokenGlobe from '../icons/UilBorkenGlobe';
import UilGlobe from '../icons/UilGlobe';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialButtons = [
    { icon: <UilWhatsapp height={26} width={26} />, label: "WhatsApp", link: "#" },
    { icon: <UilGithub height={26} width={26} />, label: "Github", link: "https://github.com/ZenthosDEV" },
    { icon: <UilDiscord height={26} width={26} />, label: "Discord", link: "https://discord.gg/KhN8BBtGYD" },
    { icon: <UilYoutube height={26} width={26} />, label: "YouTube", link: "#" },
    { icon: <UilTwitter height={26} width={26} />, label: "Twitter", link: "#" },
  ];

  return (
    <div className="fixed bottom-10 right-4 z-[999] flex flex-col items-end gap-2">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-2"
          >
            {socialButtons.map(({ icon, label, link }) => (
              <div key={label} className="group relative flex items-center">
                <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-red-800 px-2.5 py-1 text-sm capitalize text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                  {label}
                </span>
                <button
                  type="button"
                  aria-label={label}
                  onClick={() => link !== "#" && window.open(link, "_blank", "noopener,noreferrer")}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#990d0f] text-white shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {icon}
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        type="button"
        aria-label={isOpen ? "Close social links" : "Open social links"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-red-700 text-white shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isOpen ? <UilBrokenGlobe /> : <UilGlobe />}
      </button>
    </div>
  );
};

export default FloatingActionButton;
