import React from 'react';

const Contact = () => {
  return (
    <section className="py-24 bg-surface-container-highest" id="contact">
      <div className="max-w-7xl mx-auto px-8">
        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 p-12 md:p-20 bg-primary-container text-on-primary">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8">Let's start your <br/>next chapter.</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-fixed">call</span>
                <div>
                  <p className="font-bold">Phone</p>
                  <a href="tel:2244402100" className="text-on-primary/60 hover:text-white transition-colors">224-440-2100</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-fixed">mail</span>
                <div>
                  <p className="font-bold">Email</p>
                  <a href="mailto:joeprindle1@gmail.com" className="text-on-primary/60 hover:text-white transition-colors">joeprindle1@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 p-12 md:p-20">
            <form name="contact" method="POST" data-netlify="true" className="space-y-6">
              <input type="hidden" name="form-name" value="contact" />
              <div>
                <label className="block text-sm font-label mb-2 text-on-surface-variant">Full Name</label>
                <input name="name" className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all" placeholder="John Doe" type="text" required/>
              </div>
              <div>
                <label className="block text-sm font-label mb-2 text-on-surface-variant">Email Address</label>
                <input name="email" className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all" placeholder="john@example.com" type="email" required/>
              </div>
              <div>
                <label className="block text-sm font-label mb-2 text-on-surface-variant">Message</label>
                <textarea name="message" className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all" placeholder="I'm interested in viewing properties in Lake Villa..." rows="4" required></textarea>
              </div>
              <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:opacity-95 transition-opacity" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
