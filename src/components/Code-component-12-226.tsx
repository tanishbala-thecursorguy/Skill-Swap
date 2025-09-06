import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { X, Plus } from 'lucide-react';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface OnboardingScreenProps {
  onComplete: (userData: Partial<User>) => void;
}

const topSkills = [
  'React', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'Java', 'C++',
  'Machine Learning', 'UI/UX Design', 'Data Science', 'Blockchain', 'Mobile Development',
  'DevOps', 'Cloud Computing', 'Cybersecurity', 'Angular', 'Vue.js', 'Swift',
  'Kotlin', 'Go', 'Rust', 'Docker', 'Kubernetes', 'AWS', 'GraphQL'
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    bio: '',
    skillsToTeach: [] as string[],
    skillsToLearn: [] as string[],
  });

  const addSkill = (skill: string, type: 'teach' | 'learn') => {
    const field = type === 'teach' ? 'skillsToTeach' : 'skillsToLearn';
    if (!formData[field].includes(skill) && formData[field].length < 15) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], skill]
      }));
    }
  };

  const removeSkill = (skill: string, type: 'teach' | 'learn') => {
    const field = type === 'teach' ? 'skillsToTeach' : 'skillsToLearn';
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter(s => s !== skill)
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.username.trim() && formData.name.trim();
      case 2:
        return formData.bio.trim();
      case 3:
        return formData.skillsToTeach.length > 0 && formData.skillsToLearn.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="h-screen w-full bg-background flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <motion.h1 
            className="text-3xl text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Welcome to Skill-Swap
          </motion.h1>
          <p className="text-muted-foreground">
            Step {step} of 3 - Let's set up your profile
          </p>
          
          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2 mt-4">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-foreground">Username</label>
                <Input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="Enter your username"
                  className="bg-input-background border-border text-foreground"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-foreground">Full Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                  className="bg-input-background border-border text-foreground"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <label className="block text-sm mb-2 text-foreground">Bio</label>
              <Textarea
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell us about yourself, your interests, and what you're passionate about..."
                rows={4}
                className="bg-input-background border-border text-foreground resize-none"
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-3 text-foreground">
                  Skills I Can Teach ({formData.skillsToTeach.length}/15)
                </label>
                
                {formData.skillsToTeach.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.skillsToTeach.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-primary/20 text-primary border-primary/30 pr-1"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill, 'teach')}
                          className="ml-1 hover:text-destructive"
                        >
                          <X size={12} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {topSkills
                    .filter(skill => !formData.skillsToTeach.includes(skill))
                    .slice(0, 12)
                    .map((skill) => (
                      <button
                        key={skill}
                        onClick={() => addSkill(skill, 'teach')}
                        className="px-3 py-1 text-xs bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground rounded-full transition-colors"
                      >
                        <Plus size={12} className="inline mr-1" />
                        {skill}
                      </button>
                    ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-3 text-foreground">
                  Skills I Want to Learn ({formData.skillsToLearn.length}/15)
                </label>
                
                {formData.skillsToLearn.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.skillsToLearn.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-secondary/20 text-secondary-foreground border-secondary/30 pr-1"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill, 'learn')}
                          className="ml-1 hover:text-destructive"
                        >
                          <X size={12} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {topSkills
                    .filter(skill => !formData.skillsToLearn.includes(skill))
                    .slice(0, 12)
                    .map((skill) => (
                      <button
                        key={skill}
                        onClick={() => addSkill(skill, 'learn')}
                        className="px-3 py-1 text-xs bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground rounded-full transition-colors"
                      >
                        <Plus size={12} className="inline mr-1" />
                        {skill}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="border-border text-foreground"
            >
              Back
            </Button>
          )}
          
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`ml-auto bg-primary text-primary-foreground hover:bg-primary/90 ${
              !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {step === 3 ? 'Complete Setup' : 'Next'}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}