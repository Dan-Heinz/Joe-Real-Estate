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
