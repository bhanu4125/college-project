'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchProjects } from '@/hooks/useData';
import { ProjectCard, ProjectCardSkeleton } from '@/components/projects/ProjectCard';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Form';
import { Badge } from '@/components/ui';
import { DEPARTMENTS, PROJECT_CATEGORIES, TECH_STACK_OPTIONS } from '@/lib/constants';

export function ExplorePage() {
  const [filters, setFilters] = useState({
    search: '',
    department: [],
    category: [],
    tech_stack: [],
  });
  const [page, setPage] = useState(0);

  const { data, isLoading } = useSearchProjects(filters, 12, page * 12);

  const handleTechToggle = (tech: string) => {
    setFilters(prev => ({
      ...prev,
      tech_stack: prev.tech_stack.includes(tech)
        ? prev.tech_stack.filter(t => t !== tech)
        : [...prev.tech_stack, tech],
    }));
    setPage(0);
  };

  const handleDepartmentToggle = (dept: string) => {
    setFilters(prev => ({
      ...prev,
      department: prev.department.includes(dept)
        ? prev.department.filter(d => d !== dept)
        : [...prev.department, dept],
    }));
    setPage(0);
  };

  const projects = data?.projects || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 12);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-20">
              {/* Search */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Search</h3>
                <Input
                  placeholder="Search projects..."
                  value={filters.search}
                  onChange={e => setFilters({ ...filters, search: e.target.value })}
                />
              </div>

              {/* Departments */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Department</h3>
                <div className="space-y-2">
                  {DEPARTMENTS.map(dept => (
                    <label key={dept} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.department.includes(dept)}
                        onChange={() => handleDepartmentToggle(dept)}
                        className="rounded"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{dept}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Category</h3>
                <div className="space-y-2">
                  {PROJECT_CATEGORIES.map(cat => (
                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.category.includes(cat.id)}
                        onChange={() =>
                          setFilters(prev => ({
                            ...prev,
                            category: prev.category.includes(cat.id)
                              ? prev.category.filter(c => c !== cat.id)
                              : [...prev.category, cat.id],
                          }))
                        }
                        className="rounded"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {TECH_STACK_OPTIONS.slice(0, 20).map(tech => (
                    <label key={tech} className="flex items-center gap-2 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={filters.tech_stack.includes(tech)}
                        onChange={() => handleTechToggle(tech)}
                        className="rounded"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{tech}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <Button
                variant="ghost"
                onClick={() => {
                  setFilters({ search: '', department: [], category: [], tech_stack: [] });
                  setPage(0);
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Explore Projects</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Found {total} {total === 1 ? 'project' : 'projects'}
              </p>
            </div>

            {isLoading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400 mb-4">No projects found</p>
                <Button variant="primary" asChild>
                  <Link href="/upload">Be the first to upload</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {projects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      variant="secondary"
                      disabled={page === 0}
                      onClick={() => setPage(p => Math.max(0, p - 1))}
                    >
                      ← Previous
                    </Button>
                    <div className="text-gray-600 dark:text-gray-400">
                      Page {page + 1} of {totalPages}
                    </div>
                    <Button
                      variant="secondary"
                      disabled={page >= totalPages - 1}
                      onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                    >
                      Next →
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
