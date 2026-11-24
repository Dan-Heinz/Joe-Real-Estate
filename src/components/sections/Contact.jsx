import React from 'react';
import { PhoneIcon, MailIcon } from '../ui/Icons';

const Contact = () => {
  return (
    <section className="py-24 bg-surface-container-highest scroll-mt-24" id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 p-10 md:p-20 bg-primary-container text-on-primary">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">
              Let&apos;s start your <br />next chapter.
            </h2>
            <p className="text-on-primary/80 font-light leading-relaxed mb-10 max-w-md">
              Buying or selling in Lake County, IL or Southeast Wisconsin? Reach out directly for a relaxed, no-pressure conversation about your goals.
            </p>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <PhoneIcon className="w-6 h-6 text-primary-fixed shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Phone</p>
                  <a
                    href="tel:2244402100"
                    className="text-on-primary/80 hover:text-white transition-colors"
                  >
                    224-440-2100
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MailIcon className="w-6 h-6 text-primary-fixed shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Email</p>
                  <a
                    href="mailto:joeprindle1@gmail.com"
                    className="text-on-primary/80 hover:text-white transition-colors"
                  >
                    joeprindle1@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 p-10 md:p-20">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              className="space-y-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-label mb-2 text-on-surface-variant"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="John Doe"
                  type="text"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-label mb-2 text-on-surface-variant"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="john@example.com"
                  type="email"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-label mb-2 text-on-surface-variant"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/30 transition-all"
                  placeholder="I'm interested in homes in Lake County, IL or Southeast Wisconsin..."
                  rows="4"
                  required
                />
              </div>
              <button
                className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:opacity-95 transition-opacity"
                type="submit"
              >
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
