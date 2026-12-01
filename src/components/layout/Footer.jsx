import React from 'react';
import { Link } from 'react-router-dom';
import { HOMESMART_URL } from '../../seo/metadata';

const Footer = () => {
  return (
    <footer className="w-full border-t border-primary/10 bg-surface">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 px-8 md:px-12 py-16 w-full max-w-7xl mx-auto">
        <div className="space-y-5 max-w-sm">
          <div className="font-headline font-bold text-primary text-2xl uppercase tracking-widest">
            Joe Prindle
          </div>
          <p className="text-on-surface/75 text-sm font-body leading-relaxed">
            Professional, approachable real estate service across Lake County, Illinois and Southeast Wisconsin — including McHenry and Cook Counties — with 15+ years of local border-market experience.
          </p>
          <address className="not-italic text-sm text-on-surface/80 space-y-1.5 font-body">
            <p>
              <span className="font-semibold text-primary">Phone:</span>{' '}
              <a href="tel:2244402100" className="hover:text-primary transition-colors">
                224-440-2100
              </a>
            </p>
            <p>
              <span className="font-semibold text-primary">Email:</span>{' '}
              <a href="mailto:joeprindle1@gmail.com" className="hover:text-primary transition-colors">
                joeprindle1@gmail.com
              </a>
            </p>
            <p className="text-on-surface/65">
              Lake Villa, IL &bull; Serving Lake County, IL &amp; Southeast Wisconsin
            </p>
          </address>

          {/* Social Icons — Joe Prindle Real Estate */}
          <div className="flex gap-4 items-center pt-1">
            <a
              className="inline-flex items-center justify-center p-2 -m-2 text-primary hover:opacity-75 transition-opacity"
              href="https://www.facebook.com/joe.prindle1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe Prindle on Facebook"
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            <a
              className="inline-flex items-center justify-center p-2 -m-2 text-primary hover:opacity-75 transition-opacity"
              href="https://www.instagram.com/joeprindle1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe Prindle on Instagram"
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              className="inline-flex items-center justify-center p-2 -m-2 text-primary hover:opacity-75 transition-opacity"
              href="https://x.com/JoePrindle1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe Prindle on X"
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 1200 1227" fill="currentColor">
                <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.163 519.284ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
              </svg>
            </a>

            <a
              className="inline-flex items-center justify-center p-2 -m-2 text-primary hover:opacity-75 transition-opacity"
              href="https://www.linkedin.com/in/joeprindlehomes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe Prindle on LinkedIn"
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 w-full lg:w-auto">
          <div className="space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-wider">Lake County, IL</p>
            <ul className="space-y-2 text-sm text-on-surface/75">
              <li><Link className="hover:text-primary transition-colors" to="/regions/#lake-county">Lake Villa &amp; Lindenhurst</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#lake-county">Antioch &amp; Chain O&apos;Lakes</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#lake-county">Round Lake &amp; Fox Lake</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#lake-county">Grayslake &amp; Gurnee</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#lake-county">Libertyville, Wadsworth &amp; Wauconda</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-wider">Southeast Wisconsin</p>
            <ul className="space-y-2 text-sm text-on-surface/75">
              <li><Link className="hover:text-primary transition-colors" to="/regions/#southeast-wisconsin">Pleasant Prairie &amp; Kenosha</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#southeast-wisconsin">Twin Lakes &amp; Salem Lakes</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#southeast-wisconsin">Bristol &amp; Somers</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#southeast-wisconsin">Lake Geneva, Fontana &amp; Genoa City</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/#southeast-wisconsin">Burlington, Mount Pleasant &amp; Racine</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-wider">Resources</p>
            <ul className="space-y-2 text-sm text-on-surface/75">
              <li>
                <a className="hover:text-primary transition-colors" href={HOMESMART_URL} target="_blank" rel="noopener noreferrer">
                  Property Search
                </a>
              </li>
              <li><Link className="hover:text-primary transition-colors" to="/regions/">All Areas Served</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/#contact">Contact Joe</Link></li>
              <li>
                <a className="hover:text-primary transition-colors" href="https://homesmart.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="https://homesmart.com/accessibility-statement/" target="_blank" rel="noopener noreferrer">
                  Accessibility
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="https://homesmart.com/terms-and-conditions/" target="_blank" rel="noopener noreferrer">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="px-8 md:px-12 py-8 border-t border-primary/5 max-w-7xl mx-auto text-center md:text-left">
        <p className="text-xs text-on-surface/60 font-label">
          &copy; <span id="year" suppressHydrationWarning>{new Date().getFullYear()}</span> Joe Prindle Real Estate. All rights reserved.
        </p>
        <p className="text-xs text-on-surface/50 font-label mt-2">
          REALTOR&reg; | IL License # 475.172530 | WI License # 88119 - 94 | Brokerage: HomeSmart Connect &mdash; Libertyville, IL 60048
        </p>
      </div>
    </footer>
  );
};

export default Footer;
