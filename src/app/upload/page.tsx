'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useData';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Form';
import { Card, CardBody, CardHeader } from '@/components/ui';
import { Badge } from '@/components/ui';
import { DEPARTMENTS, PROJECT_CATEGORIES, TECH_STACK_OPTIONS } from '@/lib/constants';
import { ProjectCreateSchema } from '@/lib/validators';
import { supabase } from '@/lib/db';
import { generateSlug } from '@/lib/db';

export function UploadProjectPage() {
  const router = useRouter();
  const { data: session } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tech_stack: [] as string[],
    github_url: '',
    live_demo_url: '',
    category: 'web',
    department: 'CSE',
    year_of_graduation: new Date().getFullYear(),
    challenges_faced: [] as Array<{ title: string; description: string; solution?: string }>,
    tips_for_beginners: [] as Array<{ title: string; content: string }>,
    project_structure_explanation: '',
  });

  const [newChallenge, setNewChallenge] = useState({ title: '', description: '', solution: '' });
  const [newTip, setNewTip] = useState({ title: '', content: '' });

  if (!session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Please sign in first</h1>
          <Button variant="primary" asChild>
            <a href="/auth/login">Sign In</a>
          </Button>
        </div>
      </div>
    );
  }

  const handleTechToggle = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      tech_stack: prev.tech_stack.includes(tech)
        ? prev.tech_stack.filter(t => t !== tech)
        : [...prev.tech_stack, tech],
    }));
  };

  const handleAddChallenge = () => {
    if (newChallenge.title && newChallenge.description) {
      setFormData(prev => ({
        ...prev,
        challenges_faced: [...prev.challenges_faced, newChallenge],
      }));
      setNewChallenge({ title: '', description: '', solution: '' });
    }
  };

  const handleRemoveChallenge = (index: number) => {
    setFormData(prev => ({
      ...prev,
      challenges_faced: prev.challenges_faced.filter((_, i) => i !== index),
    }));
  };

  const handleAddTip = () => {
    if (newTip.title && newTip.content) {
      setFormData(prev => ({
        ...prev,
        tips_for_beginners: [...prev.tips_for_beginners, newTip],
      }));
      setNewTip({ title: '', content: '' });
    }
  };

  const handleRemoveTip = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tips_for_beginners: prev.tips_for_beginners.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      // Validate form
      const validated = ProjectCreateSchema.parse(formData);

      // Create project
      const { data: project, error: projectError } = await supabase
        .from('projects')
        .insert({
          ...validated,
          senior_id: session.user.id,
          slug: generateSlug(validated.title),
          status: 'published',
        })
        .select()
        .single();

      if (projectError) throw projectError;

      router.push(`/projects/${project.slug}`);
    } catch (error: any) {
      if (error.errors) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          newErrors[err.path.join('.')] = err.message;
        });
        setErrors(newErrors);
      } else {
        setErrors({ submit: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Upload Your Project</h1>
          <p className="text-gray-600 dark:text-gray-400">Share your project with freshers and help them learn</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {errors.submit && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400">
              {errors.submit}
            </div>
          )}

          {/* Basic Info */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Basic Information</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Project Title"
                placeholder="Your amazing project"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                error={errors.title}
              />
              <Textarea
                label="Description"
                placeholder="What your project does and why it's interesting..."
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                error={errors.description}
                className="min-h-[120px]"
              />
              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="Department"
                  options={DEPARTMENTS.map(d => ({ value: d, label: d }))}
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value as any })}
                />
                <Select
                  label="Category"
                  options={PROJECT_CATEGORIES.map(c => ({ value: c.id, label: c.label }))}
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                  error={errors.category}
                />
              </div>
              <Input
                label="Year of Graduation"
                type="number"
                value={formData.year_of_graduation}
                onChange={e => setFormData({ ...formData, year_of_graduation: parseInt(e.target.value) })}
                error={errors.year_of_graduation}
              />
            </CardBody>
          </Card>

          {/* Links */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Links</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="GitHub Repository URL"
                placeholder="https://github.com/..."
                value={formData.github_url}
                onChange={e => setFormData({ ...formData, github_url: e.target.value })}
                error={errors.github_url}
              />
              <Input
                label="Live Demo URL (optional)"
                placeholder="https://your-demo.com"
                value={formData.live_demo_url}
                onChange={e => setFormData({ ...formData, live_demo_url: e.target.value })}
                error={errors.live_demo_url}
              />
            </CardBody>
          </Card>

          {/* Technologies */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Technologies Used</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {TECH_STACK_OPTIONS.map(tech => (
                  <label
                    key={tech}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition ${
                      formData.tech_stack.includes(tech)
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.tech_stack.includes(tech)}
                      onChange={() => handleTechToggle(tech)}
                      className="mr-2"
                    />
                    {tech}
                  </label>
                ))}
              </div>
              {errors.tech_stack && <p className="text-red-500 text-sm">{errors.tech_stack}</p>}
            </CardBody>
          </Card>

          {/* Project Structure */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Project Structure</h2>
            </CardHeader>
            <CardBody>
              <Textarea
                label="Explain your project structure"
                placeholder="Describe how your project is organized (folders, files, dependencies, etc.)"
                value={formData.project_structure_explanation}
                onChange={e => setFormData({ ...formData, project_structure_explanation: e.target.value })}
                className="min-h-[200px]"
              />
            </CardBody>
          </Card>

          {/* Challenges */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Challenges You Faced</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="space-y-3">
                {formData.challenges_faced.map((challenge, idx) => (
                  <div key={idx} className="p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{challenge.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{challenge.description}</p>
                    </div>
                    <Button variant="danger" size="sm" onClick={() => handleRemoveChallenge(idx)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 border-t pt-4">
                <Input
                  label="Challenge Title"
                  placeholder="e.g., Database Optimization"
                  value={newChallenge.title}
                  onChange={e => setNewChallenge({ ...newChallenge, title: e.target.value })}
                />
                <Textarea
                  label="Challenge Description"
                  placeholder="What was the challenge and how you overcame it"
                  value={newChallenge.description}
                  onChange={e => setNewChallenge({ ...newChallenge, description: e.target.value })}
                  className="min-h-[80px]"
                />
                <Textarea
                  label="Solution (optional)"
                  placeholder="How you solved it"
                  value={newChallenge.solution}
                  onChange={e => setNewChallenge({ ...newChallenge, solution: e.target.value })}
                  className="min-h-[80px]"
                />
                <Button variant="secondary" onClick={handleAddChallenge}>
                  Add Challenge
                </Button>
              </div>
            </CardBody>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Tips for Beginners</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="space-y-3">
                {formData.tips_for_beginners.map((tip, idx) => (
                  <div key={idx} className="p-3 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{tip.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{tip.content}</p>
                    </div>
                    <Button variant="danger" size="sm" onClick={() => handleRemoveTip(idx)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <div className="space-y-3 border-t pt-4">
                <Input
                  label="Tip Title"
                  placeholder="e.g., Use Environment Variables"
                  value={newTip.title}
                  onChange={e => setNewTip({ ...newTip, title: e.target.value })}
                />
                <Textarea
                  label="Tip Description"
                  placeholder="Helpful advice for beginners working on this type of project"
                  value={newTip.content}
                  onChange={e => setNewTip({ ...newTip, content: e.target.value })}
                  className="min-h-[80px]"
                />
                <Button variant="secondary" onClick={handleAddTip}>
                  Add Tip
                </Button>
              </div>
            </CardBody>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button variant="primary" size="lg" type="submit" isLoading={loading}>
              Publish Project
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="/dashboard">Cancel</a>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
