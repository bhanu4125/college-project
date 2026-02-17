'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useProjectBySlug, useComments, useAddComment } from '@/hooks/useData';
import { useAuth } from '@/hooks/useData';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader, Avatar, Badge } from '@/components/ui';
import { Textarea } from '@/components/ui/Form';
import { formatDate, formatTimeAgo } from '@/lib/utils';

interface ProjectDetailsPageProps {
  params: {
    slug: string;
  };
}

export function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = params;
  const { data: project, isLoading: projectLoading } = useProjectBySlug(slug);
  const { data: session } = useAuth();
  const { data: comments } = useComments(project?.id || '');
  const { mutate: addComment, isPending: isAddingComment } = useAddComment();
  const [commentContent, setCommentContent] = useState('');

  const handleAddComment = () => {
    if (!session?.user || !project || !commentContent.trim()) return;

    addComment({
      projectId: project.id,
      userId: session.user.id,
      content: commentContent,
    });
    setCommentContent('');
  };

  if (projectLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project not found</h1>
          <Button variant="primary" asChild>
            <Link href="/explore">Back to Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  const senior = project.profiles;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/explore" className="text-blue-600 hover:text-blue-700 mb-4 inline-block">
            ← Back to Projects
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h1>
          <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
            <span>{formatDate(project.created_at)}</span>
            <span>•</span>
            <span>👁 {project.view_count} views</span>
          </div>
        </div>

        {/* Thumbnail */}
        {project.thumbnail_url && (
          <div className="rounded-lg overflow-hidden mb-8 h-96 bg-gray-200 dark:bg-gray-700">
            <img
              src={project.thumbnail_url}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">About</h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400 text-lg">{project.description}</p>

                {/* Tech Stack */}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map(tech => (
                      <Badge key={tech} variant="primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  {project.github_url && (
                    <Button variant="secondary" asChild>
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                        GitHub Repository
                      </a>
                    </Button>
                  )}
                  {project.live_demo_url && (
                    <Button variant="secondary" asChild>
                      <a href={project.live_demo_url} target="_blank" rel="noopener noreferrer">
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardBody>
            </Card>

            {/* Project Structure */}
            {project.project_structure_explanation && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Project Structure</h2>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                    {project.project_structure_explanation}
                  </p>
                </CardBody>
              </Card>
            )}

            {/* Challenges Faced */}
            {project.challenges_faced && project.challenges_faced.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Challenges Faced</h2>
                </CardHeader>
                <CardBody>
                  <div className="space-y-6">
                    {project.challenges_faced.map((challenge: any, idx: number) => (
                      <div key={idx} className="border-l-4 border-yellow-500 pl-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{challenge.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{challenge.description}</p>
                        {challenge.solution && (
                          <div className="mt-2">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Solution:</p>
                            <p className="text-gray-600 dark:text-gray-400">{challenge.solution}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Tips for Beginners */}
            {project.tips_for_beginners && project.tips_for_beginners.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Tips for Beginners</h2>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    {project.tips_for_beginners.map((tip: any, idx: number) => (
                      <div key={idx} className="border-l-4 border-green-500 pl-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{tip.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{tip.content}</p>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Discussion</h2>
              </CardHeader>
              <CardBody className="space-y-6">
                {session?.user ? (
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Ask a question or share your thoughts..."
                      value={commentContent}
                      onChange={e => setCommentContent(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button
                      variant="primary"
                      onClick={handleAddComment}
                      isLoading={isAddingComment}
                      disabled={!commentContent.trim()}
                    >
                      Post Comment
                    </Button>
                  </div>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">
                    <Link href="/auth/login" className="text-blue-600 hover:underline">
                      Sign in
                    </Link>{' '}
                    to participate in the discussion.
                  </p>
                )}

                {/* Comments List */}
                <div className="space-y-4">
                  {comments?.map(comment => (
                    <div key={comment.id} className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 py-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar
                          name={comment.profiles?.username}
                          size="sm"
                          src={comment.profiles?.avatar_url}
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{comment.profiles?.username}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatTimeAgo(comment.created_at)}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Author Card */}
            <Card className="sticky top-20 mb-6">
              <CardBody className="space-y-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">About the Author</h3>
                <div className="text-center">
                  <Avatar
                    name={senior?.full_name}
                    size="lg"
                    src={senior?.avatar_url}
                    className="mx-auto mb-3"
                  />
                  <h4 className="font-semibold text-gray-900 dark:text-white">{senior?.full_name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">@{senior?.username}</p>
                  <Badge variant="primary" className="mt-2">
                    Senior
                  </Badge>
                </div>
                {senior?.bio && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">{senior.bio}</p>
                )}
              </CardBody>
            </Card>

            {/* Project Info */}
            <Card>
              <CardBody className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{project.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Category</p>
                  <Badge variant="primary">{project.category}</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Uploaded</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{formatDate(project.created_at)}</p>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
