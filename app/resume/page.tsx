'use client';

import { useState } from 'react';
import { 
  Download, 
  FileText, 
  Sparkles,
  Eye,
  Plus,
  Trash2
} from 'lucide-react';

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
}

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
  projects: Project[];
}

export default function ResumePage() {
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: ''
    },
    summary: '',
    experience: [
      { id: '1', title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }
    ],
    education: [
      { id: '1', degree: '', school: '', location: '', graduationDate: '', gpa: '' }
    ],
    skills: '',
    projects: [
      { id: '1', name: '', description: '', technologies: '', link: '' }
    ]
  });

  const handlePersonalInfoChange = (field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now().toString(), title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }]
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { id: Date.now().toString(), degree: '', school: '', location: '', graduationDate: '', gpa: '' }]
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, { id: Date.now().toString(), name: '', description: '', technologies: '', link: '' }]
    }));
  };

  const removeProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  const updateProject = (id: string, field: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    }));
  };

  const handleDownload = () => {
    alert('PDF download will be implemented with @react-pdf/renderer');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Resume Builder</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Create ATS-friendly resumes with AI assistance
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 font-medium transition ${
              activeTab === 'editor'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <FileText className="h-5 w-5" />
            Editor
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 font-medium transition ${
              activeTab === 'preview'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            <Eye className="h-5 w-5" />
            Preview
          </button>
        </div>
      </div>

      {activeTab === 'editor' ? (
        <div className="space-y-8">
          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Personal Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                label="Full Name"
                value={resumeData.personalInfo.fullName}
                onChange={(value) => handlePersonalInfoChange('fullName', value)}
                placeholder="John Doe"
              />
              <InputField
                label="Email"
                type="email"
                value={resumeData.personalInfo.email}
                onChange={(value) => handlePersonalInfoChange('email', value)}
                placeholder="john@example.com"
              />
              <InputField
                label="Phone"
                value={resumeData.personalInfo.phone}
                onChange={(value) => handlePersonalInfoChange('phone', value)}
                placeholder="+1 (555) 123-4567"
              />
              <InputField
                label="Location"
                value={resumeData.personalInfo.location}
                onChange={(value) => handlePersonalInfoChange('location', value)}
                placeholder="San Francisco, CA"
              />
              <InputField
                label="LinkedIn"
                value={resumeData.personalInfo.linkedin}
                onChange={(value) => handlePersonalInfoChange('linkedin', value)}
                placeholder="linkedin.com/in/johndoe"
              />
              <InputField
                label="GitHub"
                value={resumeData.personalInfo.github}
                onChange={(value) => handlePersonalInfoChange('github', value)}
                placeholder="github.com/johndoe"
              />
            </div>
          </section>

          {/* Professional Summary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Professional Summary</h2>
            <textarea
              value={resumeData.summary}
              onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
              placeholder="Write a brief professional summary..."
              rows={4}
              className="w-full rounded-xl border border-slate-200 p-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
            />
          </section>

          {/* Experience */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Experience</h2>
              <button
                onClick={addExperience}
                className="flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            <div className="space-y-4">
              {resumeData.experience.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <div className="flex justify-between mb-3">
                    <InputField
                      label="Job Title"
                      value={exp.title}
                      onChange={(value) => updateExperience(exp.id, 'title', value)}
                      placeholder="Software Engineer"
                    />
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      label="Company"
                      value={exp.company}
                      onChange={(value) => updateExperience(exp.id, 'company', value)}
                      placeholder="Company Name"
                    />
                    <InputField
                      label="Location"
                      value={exp.location}
                      onChange={(value) => updateExperience(exp.id, 'location', value)}
                      placeholder="City, State"
                    />
                    <InputField
                      label="Start Date"
                      type="date"
                      value={exp.startDate}
                      onChange={(value) => updateExperience(exp.id, 'startDate', value)}
                    />
                    <InputField
                      label="End Date"
                      type="date"
                      value={exp.endDate}
                      onChange={(value) => updateExperience(exp.id, 'endDate', value)}
                    />
                  </div>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    placeholder="Describe your responsibilities and achievements..."
                    rows={3}
                    className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Education</h2>
              <button
                onClick={addEducation}
                className="flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            <div className="space-y-4">
              {resumeData.education.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <div className="flex justify-between mb-3">
                    <InputField
                      label="Degree"
                      value={edu.degree}
                      onChange={(value) => updateEducation(edu.id, 'degree', value)}
                      placeholder="Bachelor of Science in Computer Science"
                    />
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      label="School"
                      value={edu.school}
                      onChange={(value) => updateEducation(edu.id, 'school', value)}
                      placeholder="University Name"
                    />
                    <InputField
                      label="Location"
                      value={edu.location}
                      onChange={(value) => updateEducation(edu.id, 'location', value)}
                      placeholder="City, State"
                    />
                    <InputField
                      label="Graduation Date"
                      type="date"
                      value={edu.graduationDate}
                      onChange={(value) => updateEducation(edu.id, 'graduationDate', value)}
                    />
                    <InputField
                      label="GPA"
                      value={edu.gpa}
                      onChange={(value) => updateEducation(edu.id, 'gpa', value)}
                      placeholder="3.8"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Skills</h2>
            <textarea
              value={resumeData.skills}
              onChange={(e) => setResumeData(prev => ({ ...prev, skills: e.target.value }))}
              placeholder="List your skills separated by commas (e.g., JavaScript, React, Node.js, Python)"
              rows={3}
              className="w-full rounded-xl border border-slate-200 p-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
            />
          </section>

          {/* Projects */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Projects</h2>
              <button
                onClick={addProject}
                className="flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>
            <div className="space-y-4">
              {resumeData.projects.map((proj) => (
                <div key={proj.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                  <div className="flex justify-between mb-3">
                    <InputField
                      label="Project Name"
                      value={proj.name}
                      onChange={(value) => updateProject(proj.id, 'name', value)}
                      placeholder="My Awesome Project"
                    />
                    <button
                      onClick={() => removeProject(proj.id)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <InputField
                    label="Description"
                    value={proj.description}
                    onChange={(value) => updateProject(proj.id, 'description', value)}
                    placeholder="Brief description of the project"
                  />
                  <div className="grid gap-4 sm:grid-cols-2 mt-4">
                    <InputField
                      label="Technologies"
                      value={proj.technologies}
                      onChange={(value) => updateProject(proj.id, 'technologies', value)}
                      placeholder="React, Node.js, MongoDB"
                    />
                    <InputField
                      label="Link"
                      value={proj.link}
                      onChange={(value) => updateProject(proj.id, 'link', value)}
                      placeholder="https://github.com/username/project"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 font-medium text-white transition hover:bg-sky-700"
            >
              <Download className="h-5 w-5" />
              Download PDF
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Sparkles className="h-5 w-5" />
              AI Optimize
            </button>
          </div>
        </div>
      ) : (
        <ResumePreview data={resumeData} />
      )}
    </div>
  );
}

function InputField({ label, value, onChange, type = 'text', placeholder }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
      />
    </div>
  );
}

function ResumePreview({ data }: { data: ResumeData }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="max-w-3xl mx-auto">
        <div className="border-b border-slate-200 pb-6 mb-6 dark:border-slate-700">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{data.personalInfo.fullName || 'Your Name'}</h1>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
            {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
            {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
          </div>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-sky-600">
            {data.personalInfo.linkedin && <a href={data.personalInfo.linkedin} className="hover:underline">{data.personalInfo.linkedin}</a>}
            {data.personalInfo.github && <a href={data.personalInfo.github} className="hover:underline">{data.personalInfo.github}</a>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Professional Summary</h2>
            <p className="text-slate-600 dark:text-slate-300">{data.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && data.experience[0].title && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Experience</h2>
            {data.experience.map((exp: Experience) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between">
                  <h3 className="font-medium text-slate-900 dark:text-white">{exp.title}</h3>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{exp.startDate} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{exp.company} • {exp.location}</p>
                {exp.description && <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {data.education.length > 0 && data.education[0].degree && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Education</h2>
            {data.education.map((edu: Education) => (
              <div key={edu.id} className="mb-4">
                <div className="flex justify-between">
                  <h3 className="font-medium text-slate-900 dark:text-white">{edu.degree}</h3>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{edu.graduationDate}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{edu.school} • {edu.location}</p>
                {edu.gpa && <p className="text-sm text-slate-600 dark:text-slate-300">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Skills</h2>
            <p className="text-slate-600 dark:text-slate-300">{data.skills}</p>
          </div>
        )}

        {data.projects.length > 0 && data.projects[0].name && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Projects</h2>
            {data.projects.map((proj: Project) => (
              <div key={proj.id} className="mb-4">
                <h3 className="font-medium text-slate-900 dark:text-white">{proj.name}</h3>
                {proj.description && <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{proj.description}</p>}
                {proj.technologies && <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Technologies: {proj.technologies}</p>}
                {proj.link && <a href={proj.link} className="text-sm text-sky-600 hover:underline">{proj.link}</a>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
