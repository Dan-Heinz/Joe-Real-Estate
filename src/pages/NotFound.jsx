import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../seo/usePageMeta';

const NotFound = () => {
  usePageMeta('/404');

  return (
    <main className="pt-36 pb-24 bg-surface min-h-[75vh] flex items-center">
      <div className="max-w-3xl mx-auto px-8 text-center">
        <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
          404 — Page Not Found
        </p>
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-primary tracking-tight mb-6">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-lg text-on-surface-variant font-light leading-relaxed mb-10">
          Explore Lake County, IL and Southeast Wisconsin real estate communities, or head back to the homepage to connect with Joe Prindle.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-base hover:opacity-95 transition-opacity"
          >
            Back to Home
          </Link>
          <Link
            to="/regions/"
            className="bg-surface-container text-primary px-8 py-4 rounded-xl font-bold text-base hover:bg-surface-container-high transition-colors"
          >
            Explore Areas Served
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
