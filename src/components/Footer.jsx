import React from 'react'
import { IoLogoFacebook, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from 'react-icons/io5'

export default function Footer() {
  const footerLinks = [
    'Audio Description', 'Help Center', 'Gift Cards',
    'Media Center', 'Investor Relations', 'Jobs',
    'Terms of Use', 'Privacy', 'Legal Notices',
    'Cookie Preferences', 'Corporate Information', 'Contact Us'
  ]

  return (
    <footer className="bg-netflix-bg border-t border-netflix-border/50 text-netflix-text-secondary py-12 px-6 md:px-8 mt-12 select-none">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* SOCIAL LINKS */}
        <div className="flex space-x-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-2xl text-netflix-text-secondary hover:text-white transition-colors hover:scale-110"
          >
            <IoLogoFacebook />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-2xl text-netflix-text-secondary hover:text-white transition-colors hover:scale-110"
          >
            <IoLogoInstagram />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-2xl text-netflix-text-secondary hover:text-white transition-colors hover:scale-110"
          >
            <IoLogoTwitter />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-2xl text-netflix-text-secondary hover:text-white transition-colors hover:scale-110"
          >
            <IoLogoYoutube />
          </a>
        </div>

        {/* FOOTER DIRECTORY GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-xs font-light">
          {footerLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="hover:underline transition-all hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        {/* SERVICE CODE */}
        <div>
          <button className="px-4 py-2 border border-netflix-text-secondary text-xs rounded-md font-semibold tracking-wider hover:text-white hover:border-white transition-all cursor-pointer">
            Service Code
          </button>
        </div>

        {/* COPYRIGHT & CITATION */}
        <div className="text-[10px] space-y-2">
          <p>© 1997-2026 Netflx, Inc. All rights reserved.</p>
          <p className="font-light">
            This streaming platform is an original frontend mockup inspired by the Netflix design system. 
            Built as a professional portfolio project using React 19, Tailwind CSS v4, and Zustand.
          </p>
        </div>
      </div>
    </footer>
  )
}
