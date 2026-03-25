import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-primary/10 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 px-12 py-16 w-full max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="font-headline font-bold text-primary text-2xl uppercase tracking-widest">
            Joe Prindle
          </div>
          <p className="text-on-surface/70 max-w-xs text-sm font-body leading-relaxed">
            Professional, approachable real estate service in Lake, McHenry, and Cook Counties, with 15 years of experience across Illinois and Southeast Wisconsin.
          </p>
          {/* Social Icons — Joe Prindle Real Estate */}
          <div className="social-icons" style={{display: 'flex', gap: '16px', alignItems: 'center', marginTop: '12px'}}>
            {/* Facebook */}
            <a className="text-primary hover:opacity-75 transition-opacity" href="https://www.facebook.com/joe.prindle1/" target="_blank" rel="noopener" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a className="text-primary hover:opacity-75 transition-opacity" href="https://www.instagram.com/joeprindle1/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>

            {/* X */}
            <a className="text-primary hover:opacity-75 transition-opacity" href="https://x.com/JoePrindle1" target="_blank" rel="noopener" aria-label="X">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1200 1227" fill="currentColor">
                <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.163 519.284ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a className="text-primary hover:opacity-75 transition-opacity" href="https://www.linkedin.com/in/joeprindlehomes" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-wider">Regions</p>
            <ul className="space-y-2 text-sm text-on-surface/70">
              <li><a className="hover:text-primary transition-colors" href="/regions">Lake Villa</a></li>
              <li><a className="hover:text-primary transition-colors" href="/regions">Lindenhurst</a></li>
              <li><a className="hover:text-primary transition-colors" href="/regions">Antioch</a></li>
              <li><a className="hover:text-primary transition-colors" href="/regions">Round Lake</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-primary font-bold text-sm uppercase tracking-wider">Resources</p>
            <ul className="space-y-2 text-sm text-on-surface/70">
              <li><a className="hover:text-primary transition-colors" href="https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142" target="_blank" rel="noopener noreferrer">Property Search</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://homesmart.com/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://homesmart.com/accessibility-statement/" target="_blank" rel="noopener noreferrer">Accessibility</a></li>
              <li><a className="hover:text-primary transition-colors" href="https://homesmart.com/terms-and-conditions/" target="_blank" rel="noopener noreferrer">Terms</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="px-12 py-8 border-t border-primary/5 text-center md:text-left">
        <p className="text-xs text-on-surface/50 font-label">
          © <span id="year">{new Date().getFullYear()}</span> Joe Prindle Real Estate. All rights reserved.
        </p>
        <p className="text-[10px] text-on-surface/40 font-label mt-2">
          REALTOR® | License # 475.172530 | Brokerage: HomeSmart Connect
        </p>
      </div>
    </footer>
  );
};

export default Footer;
