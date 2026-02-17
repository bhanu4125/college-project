'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useProjects } from '@/hooks/useData';
import { ProjectCard, ProjectCardSkeleton } from '@/components/projects/ProjectCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Form';
import { Badge } from '@/components/ui';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data, isLoading } = useProjects(12, 0);

  const featuredProjects = data?.projects?.slice(0, 3) || [];
  const recentProjects = data?.projects || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Learn from Real Projects</h1>
            <p className="text-xl text-blue-100 mb-8">
              Explore projects built by seniors. Save your favorites, ask questions, and grow your skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" asChild>
                <Link href="/explore">Explore Projects</Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/upload">Share Your Project</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="border-b border-gray-200 dark:border-gray-700 py-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4">
            <Input
              placeholder="Search projects, technologies, or topics..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button variant="primary" asChild>
              <Link href={`/explore?search=${searchQuery}`}>Search</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Featured Projects</h2>
              <p className="text-gray-600 dark:text-gray-400">Handpicked projects to inspire you</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {isLoading
                ? [1, 2, 3].map(i => <ProjectCardSkeleton key={i} />)
                : featuredProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Projects */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Recent Projects</h2>
              <p className="text-gray-600 dark:text-gray-400">Latest uploads from the community</p>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/explore">View all →</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {isLoading
              ? [1, 2, 3, 4].map(i => <ProjectCardSkeleton key={i} />)
              : recentProjects.slice(0, 4).map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{data?.total || 0}+</div>
              <p className="text-gray-600 dark:text-gray-400">Projects Shared</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
              <p className="text-gray-600 dark:text-gray-400">Learners</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
              <p className="text-gray-600 dark:text-gray-400">Technologies</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">5 Star</div>
              <p className="text-gray-600 dark:text-gray-400">Community Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 rounded-lg m-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Share Your Project?</h2>
          <p className="text-blue-100 mb-8">Help freshers learn by sharing your experience and code.</p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/upload">Upload Your Project</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
