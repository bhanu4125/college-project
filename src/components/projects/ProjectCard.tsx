'use client';

import React from 'react';
import Link from 'next/link';
import { Badge, Avatar, Card, CardBody } from '@/components/ui';
import { formatDate, formatTimeAgo } from '@/lib/utils';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project & { profiles?: any };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const senior = project.profiles;

  return (
    <Link href={`/projects/${project.slug}`}>
      <Card hover className="h-full overflow-hidden">
        {/* Thumbnail */}
        {project.thumbnail_url && (
          <div className="relative h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <img
              src={project.thumbnail_url}
              alt={project.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform"
            />
            {project.is_featured && (
              <div className="absolute top-2 right-2">
                <Badge variant="warning" size="sm">
                  Featured
                </Badge>
              </div>
            )}
          </div>
        )}

        <CardBody className="space-y-3">
          {/* Title */}
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech_stack.slice(0, 3).map(tech => (
              <Badge key={tech} variant="primary" size="sm">
                {tech}
              </Badge>
            ))}
            {project.tech_stack.length > 3 && (
              <Badge variant="default" size="sm">
                +{project.tech_stack.length - 3}
              </Badge>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-200 dark:bg-gray-700" />

          {/* Footer with author and meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar name={senior?.full_name} size="sm" src={senior?.avatar_url} />
              <div className="text-sm">
                <p className="font-medium text-gray-900 dark:text-white">{senior?.username}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs">{formatTimeAgo(project.created_at)}</p>
              </div>
            </div>
            <div className="text-right text-xs text-gray-500 dark:text-gray-400">
              👁 {project.view_count}
            </div>
          </div>
        </CardBody>
      </Card>
    </Link>
  );
}

export function ProjectCardSkeleton() {
  return (
    <Card>
      <div className="h-40 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      <CardBody className="space-y-3">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
            <div className="space-y-1">
              <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
              <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
