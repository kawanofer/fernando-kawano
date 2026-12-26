'use client';

import React from 'react';

import Link from 'next/link';

import { FaArrowLeft, FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center p-8">
      <div className="max-w-md text-center">
        {/* 404 Illustration */}
        <div className="text-primary mb-8 text-8xl font-bold">404</div>

        {/* Error Message */}
        <h1 className="mb-4 text-3xl font-bold text-white">Page Not Found</h1>

        <p className="text-secondary mb-8 text-lg">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. The
          page might have been moved, deleted, or you might have entered an
          incorrect URL.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="bg-cta hover:bg-cta/90 focus-visible:ring-cta focus-visible:ring-offset-background inline-flex items-center gap-2 rounded-lg px-6 py-3 text-white transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            aria-label="Go to homepage"
          >
            <FaHome aria-hidden="true" />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="bg-secondary hover:bg-secondary/90 focus-visible:ring-secondary focus-visible:ring-offset-background inline-flex items-center gap-2 rounded-lg px-6 py-3 text-white transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            aria-label="Go back to previous page"
          >
            <FaArrowLeft aria-hidden="true" />
            Go Back
          </button>
        </div>

        {/* Additional Help */}
        <div className="text-secondary mt-8 text-sm">
          <p>
            If you think this is a mistake, please{' '}
            <a
              href="mailto:kawano.fer@gmail.com"
              className="text-tertiary hover:text-tertiary/80 focus-visible:ring-tertiary focus-visible:ring-offset-background underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              contact me
            </a>{' '}
            and let me know.
          </p>
        </div>
      </div>
    </div>
  );
}
