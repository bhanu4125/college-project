'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useData';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/index';

export function Navbar() {
  const { data: session, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">PA</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">Project Archive</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/explore" className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition">
              Explore
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition">
              Dashboard
            </Link>
            <Link href="/saved" className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition">
              Saved
            </Link>
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-4">
            {isLoading ? (
              <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
            ) : session?.user ? (
              <div className="flex items-center gap-3">
                <Avatar name={session.user.email} size="md" />
                <div className="hidden sm:block">
                  <p className="text-sm text-gray-700 dark:text-gray-300">{session.user.email}</p>
                </div>
              </div>
            ) : (
              <Button variant="primary" size="sm" asChild>
                <Link href="/auth/login">Sign In</Link>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 dark:text-gray-300"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-gray-700 py-4">
            <Link href="/explore" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
              Explore
            </Link>
            <Link href="/dashboard" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
              Dashboard
            </Link>
            <Link href="/saved" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
              Saved
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:block fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
      <div className="p-6 space-y-8">
        {/* Categories */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
          <div className="space-y-2">
            {['Web Development', 'Mobile Apps', 'AI/ML', 'Backend', 'DevOps'].map(cat => (
              <Link
                key={cat}
                href={`/explore?category=${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-2 px-3 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Departments */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Departments</h3>
          <div className="space-y-2">
            {['CSE', 'ECE', 'ME', 'EE', 'IT', 'CE'].map(dept => (
              <Link
                key={dept}
                href={`/explore?department=${dept}`}
                className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-2 px-3 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
              >
                {dept}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">About</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Project Archive helps seniors share and freshers learn from real-world projects.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/explore" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Explore Projects</Link>
              <Link href="/upload" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Upload Project</Link>
              <Link href="/docs" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Documentation</Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Resources</h3>
            <div className="space-y-2 text-sm">
              <Link href="/faq" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">FAQ</Link>
              <Link href="/guidelines" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Guidelines</Link>
              <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
            <div className="space-y-2 text-sm">
              <Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Terms of Service</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">© 2026 Project Archive. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Twitter</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">GitHub</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
