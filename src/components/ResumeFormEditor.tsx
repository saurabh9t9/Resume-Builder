import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  ResumeData,
  SectionId,
  SkillGroup,
} from '../types/resume';
import {
  SECTION_LABELS,
  moveSectionByDelta,
  reorderSectionList,
} from '../utils/resumeLogic';

interface ResumeFormEditorProps {
  resumeData: ResumeData;
  onChange: (updated: ResumeData) => void;
  activeSection?: SectionId | 'personal';
  onSelectSection?: (section: SectionId | 'personal') => void;
}

export const ResumeFormEditor: React.FC<ResumeFormEditorProps> = ({
  resumeData,
  onChange,
  activeSection: controlledSection,
  onSelectSection,
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [internalSection, setInternalSection] = useState<SectionId | 'personal'>(
    'personal'
  );

  const expandedSection = controlledSection ?? internalSection;
  const setExpandedSection = (next: SectionId | 'personal') => {
    setInternalSection(next);
    onSelectSection?.(next);
  };

  const updatePersonal = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...resumeData,
      personal: {
        ...resumeData.personal,
        [field]: value,
      },
    });
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      const updatedOrder = reorderSectionList(
        resumeData.sectionOrder,
        draggedIndex,
        targetIndex
      );
      onChange({
        ...resumeData,
        sectionOrder: updatedOrder,
      });
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleMoveSection = (sectionId: SectionId, delta: -1 | 1) => {
    const updatedOrder = moveSectionByDelta(resumeData.sectionOrder, sectionId, delta);
    onChange({
      ...resumeData,
      sectionOrder: updatedOrder,
    });
  };

  const toggleSectionVisibility = (sectionId: SectionId) => {
    const isHidden = resumeData.hiddenSections.includes(sectionId);
    const updatedHidden = isHidden
      ? resumeData.hiddenSections.filter((id) => id !== sectionId)
      : [...resumeData.hiddenSections, sectionId];
    onChange({
      ...resumeData,
      hiddenSections: updatedHidden,
    });
  };

  // Experience Helpers
  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: 'New Organization',
      role: 'Senior Engineer',
      location: 'Remote',
      startDate: '2024.01',
      endDate: 'Present',
      highlights: [
        'Led architecture and delivery of core customer-facing workflows with measurable latency improvements.',
      ],
    };
    onChange({
      ...resumeData,
      experience: [newItem, ...resumeData.experience],
    });
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    onChange({
      ...resumeData,
      experience: resumeData.experience.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...resumeData,
      experience: resumeData.experience.filter((item) => item.id !== id),
    });
  };

  // Project Helpers
  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      name: 'Open Source System',
      roleOrTech: 'TypeScript · React',
      link: 'github.com/username/project',
      date: '2025',
      highlights: ['Designed modular plugin architecture and automated test suite.'],
    };
    onChange({
      ...resumeData,
      projects: [newProj, ...resumeData.projects],
    });
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange({
      ...resumeData,
      projects: resumeData.projects.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const removeProject = (id: string) => {
    onChange({
      ...resumeData,
      projects: resumeData.projects.filter((item) => item.id !== id),
    });
  };

  // Education Helpers
  const addEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: 'State University',
      degree: 'B.S. in Computer Science',
      field: 'Systems Engineering',
      location: 'City, State',
      startDate: '2016',
      endDate: '2020',
      gpaOrHonors: 'Magna Cum Laude',
    };
    onChange({
      ...resumeData,
      education: [...resumeData.education, newEdu],
    });
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    onChange({
      ...resumeData,
      education: resumeData.education.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...resumeData,
      education: resumeData.education.filter((item) => item.id !== id),
    });
  };

  // Skills Helpers
  const addSkillGroup = () => {
    const newGroup: SkillGroup = {
      id: `sk-${Date.now()}`,
      category: 'Additional Capabilities',
      items: ['System Design', 'GraphQL', 'Docker'],
      level: 4,
    };
    onChange({
      ...resumeData,
      skills: [...resumeData.skills, newGroup],
    });
  };

  const updateSkillGroup = (id: string, patch: Partial<SkillGroup>) => {
    onChange({
      ...resumeData,
      skills: resumeData.skills.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    });
  };

  const removeSkillGroup = (id: string) => {
    onChange({
      ...resumeData,
      skills: resumeData.skills.filter((g) => g.id !== id),
    });
  };

  // Certifications Helpers
  const addCertification = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: 'Professional Architecture Certification',
      issuer: 'Accredited Institute',
      year: '2025',
    };
    onChange({
      ...resumeData,
      certifications: [...resumeData.certifications, newCert],
    });
  };

  const updateCertification = (id: string, patch: Partial<CertificationItem>) => {
    onChange({
      ...resumeData,
      certifications: resumeData.certifications.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      ),
    });
  };

  const removeCertification = (id: string) => {
    onChange({
      ...resumeData,
      certifications: resumeData.certifications.filter((c) => c.id !== id),
    });
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-zinc-50/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-300 transition-colors';

  const labelClass =
    'block text-[11px] font-semibold tracking-tight text-zinc-600 dark:text-zinc-400 mb-1';

  return (
    <div className="space-y-6 pb-12">
      {/* Quick-Jump Editorial Chapter Rail */}
      <nav
        aria-label="Quick jump to resume section"
        className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-zinc-200 dark:border-zinc-800 text-xs"
      >
        <button
          type="button"
          onClick={() => setExpandedSection('personal')}
          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
            expandedSection === 'personal'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          00. Masthead
        </button>
        {resumeData.sectionOrder.map((secId, idx) => (
          <button
            key={secId}
            type="button"
            onClick={() => setExpandedSection(secId)}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
              expandedSection === secId
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            0{idx + 1}. {SECTION_LABELS[secId].split(' ')[0]}
          </button>
        ))}
      </nav>

      {/* 00. Personal Masthead Section (Single-Elevation Studio Surface) */}
      <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90">
        <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                00.
              </span>
              <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Personal Masthead
              </h2>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Identity and contact coordinates rendered at the top of Sheet 01
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setExpandedSection(expandedSection === 'personal' ? 'summary' : 'personal')
            }
            className="px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {expandedSection === 'personal' ? 'Collapse' : 'Edit Masthead'}
          </button>
        </div>

        {expandedSection === 'personal' && (
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="personal-fullName" className={labelClass}>
                Full Name
              </label>
              <input
                id="personal-fullName"
                type="text"
                value={resumeData.personal.fullName}
                onChange={(e) => updatePersonal('fullName', e.target.value)}
                placeholder="e.g. Elena Vance-Richter"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="personal-jobTitle" className={labelClass}>
                Target Role / Headline
              </label>
              <input
                id="personal-jobTitle"
                type="text"
                value={resumeData.personal.jobTitle}
                onChange={(e) => updatePersonal('jobTitle', e.target.value)}
                placeholder="e.g. Principal Systems Architect"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="personal-email" className={labelClass}>
                Email Address
              </label>
              <input
                id="personal-email"
                type="email"
                value={resumeData.personal.email}
                onChange={(e) => updatePersonal('email', e.target.value)}
                placeholder="name@domain.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="personal-phone" className={labelClass}>
                Phone Number
              </label>
              <input
                id="personal-phone"
                type="text"
                value={resumeData.personal.phone}
                onChange={(e) => updatePersonal('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="personal-location" className={labelClass}>
                Location
              </label>
              <input
                id="personal-location"
                type="text"
                value={resumeData.personal.location}
                onChange={(e) => updatePersonal('location', e.target.value)}
                placeholder="San Francisco, CA"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="personal-website" className={labelClass}>
                Portfolio / Website
              </label>
              <input
                id="personal-website"
                type="text"
                value={resumeData.personal.website}
                onChange={(e) => updatePersonal('website', e.target.value)}
                placeholder="studiovance.dev"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="personal-linkedin" className={labelClass}>
                LinkedIn / GitHub Handle
              </label>
              <input
                id="personal-linkedin"
                type="text"
                value={resumeData.personal.linkedin}
                onChange={(e) => updatePersonal('linkedin', e.target.value)}
                placeholder="linkedin.com/in/username"
                className={inputClass}
              />
            </div>
          </div>
        )}
      </section>

      {/* Reorderable Sections Header */}
      <div className="flex items-baseline justify-between px-0.5 pt-2">
        <div>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Document Hierarchy · Drag or Reorder Sections
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Rearranging chapters immediately reflows the A4 pagination
          </p>
        </div>
        <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          {resumeData.sectionOrder.length - resumeData.hiddenSections.length} /{' '}
          {resumeData.sectionOrder.length} visible
        </span>
      </div>

      {/* Single-Elevation Reorderable Section List (No Cards-Within-Cards) */}
      <div
        className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 divide-y divide-zinc-200 dark:divide-zinc-800"
        role="list"
        aria-label="Reorderable resume sections"
      >
        {resumeData.sectionOrder.map((sectionId, idx) => {
          const isExpanded = expandedSection === sectionId;
          const isHidden = resumeData.hiddenSections.includes(sectionId);
          const isDragOver = dragOverIndex === idx;
          const label = SECTION_LABELS[sectionId];

          return (
            <div
              key={sectionId}
              role="listitem"
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDrop={() => handleDrop(idx)}
              onDragEnd={() => {
                setDraggedIndex(null);
                setDragOverIndex(null);
              }}
              className={`transition-colors ${
                isDragOver ? 'bg-blue-50/50 dark:bg-blue-950/30' : ''
              } ${isHidden ? 'opacity-55' : ''}`}
            >
              {/* Section Row Header */}
              <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="cursor-grab active:cursor-grabbing text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 p-1"
                    title="Drag section to reorder"
                  >
                    <GripVertical className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                    0{idx + 1}.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSection(isExpanded ? 'personal' : sectionId)
                    }
                    className="text-left text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                  >
                    {label}
                  </button>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Move ${label} up`}
                    disabled={idx === 0}
                    onClick={() => handleMoveSection(sectionId, -1)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white disabled:opacity-25 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${label} down`}
                    disabled={idx === resumeData.sectionOrder.length - 1}
                    onClick={() => handleMoveSection(sectionId, 1)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white disabled:opacity-25 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={isHidden ? `Show ${label}` : `Hide ${label}`}
                    onClick={() => toggleSectionVisibility(sectionId)}
                    className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {isHidden ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSection(isExpanded ? 'personal' : sectionId)
                    }
                    className="ml-1 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    {isExpanded ? 'Close' : 'Edit'}
                  </button>
                </div>
              </div>

              {/* Section Body Editor (Divided by Hairlines, Zero Nested Cards) */}
              {isExpanded && (
                <div className="px-5 py-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-5 bg-zinc-50/30 dark:bg-zinc-950/30">
                  {sectionId === 'summary' && (
                    <div>
                      <div className="flex justify-between items-baseline mb-1">
                        <label htmlFor="resume-summary" className={labelClass}>
                          Executive Summary Statement
                        </label>
                        <span className="text-[11px] font-mono tabular-nums text-zinc-400">
                          {resumeData.summary.length} chars
                        </span>
                      </div>
                      <textarea
                        id="resume-summary"
                        rows={4}
                        value={resumeData.summary}
                        onChange={(e) =>
                          onChange({ ...resumeData, summary: e.target.value })
                        }
                        placeholder="Summarize your core architectural impact, years of experience, and domain focus..."
                        className={inputClass}
                      />
                    </div>
                  )}

                  {sectionId === 'experience' && (
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                          {resumeData.experience.length} roles recorded
                        </span>
                        <button
                          type="button"
                          onClick={addExperience}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Role
                        </button>
                      </div>

                      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 space-y-5">
                        {resumeData.experience.map((exp, expIdx) => (
                          <div
                            key={exp.id}
                            className={expIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono tabular-nums font-semibold text-zinc-600 dark:text-zinc-300">
                                0{expIdx + 1} · {exp.company}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove ${exp.role} at ${exp.company}`}
                                onClick={() => removeExperience(exp.id)}
                                className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className={labelClass}>Role Title</label>
                                <input
                                  type="text"
                                  aria-label={`Role title for ${exp.company}`}
                                  value={exp.role}
                                  onChange={(e) =>
                                    updateExperience(exp.id, { role: e.target.value })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Company</label>
                                <input
                                  type="text"
                                  aria-label={`Company name for ${exp.role}`}
                                  value={exp.company}
                                  onChange={(e) =>
                                    updateExperience(exp.id, {
                                      company: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Location</label>
                                <input
                                  type="text"
                                  aria-label={`Location for ${exp.company}`}
                                  value={exp.location}
                                  onChange={(e) =>
                                    updateExperience(exp.id, {
                                      location: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className={labelClass}>Start Date</label>
                                  <input
                                    type="text"
                                    aria-label={`Start date for ${exp.company}`}
                                    value={exp.startDate}
                                    onChange={(e) =>
                                      updateExperience(exp.id, {
                                        startDate: e.target.value,
                                      })
                                    }
                                    className={inputClass}
                                  />
                                </div>
                                <div>
                                  <label className={labelClass}>End Date</label>
                                  <input
                                    type="text"
                                    aria-label={`End date for ${exp.company}`}
                                    value={exp.endDate}
                                    onChange={(e) =>
                                      updateExperience(exp.id, {
                                        endDate: e.target.value,
                                      })
                                    }
                                    className={inputClass}
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className={labelClass}>
                                Impact Bullet Points (one per line)
                              </label>
                              <textarea
                                rows={3}
                                aria-label={`Highlights for ${exp.company}`}
                                value={exp.highlights.join('\n')}
                                onChange={(e) =>
                                  updateExperience(exp.id, {
                                    highlights: e.target.value.split('\n'),
                                  })
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sectionId === 'projects' && (
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                          {resumeData.projects.length} projects listed
                        </span>
                        <button
                          type="button"
                          onClick={addProject}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Project
                        </button>
                      </div>

                      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 space-y-5">
                        {resumeData.projects.map((proj, pIdx) => (
                          <div
                            key={proj.id}
                            className={pIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                                {proj.name}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove project ${proj.name}`}
                                onClick={() => removeProject(proj.id)}
                                className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className={labelClass}>Project Name</label>
                                <input
                                  type="text"
                                  aria-label={`Project name ${proj.name}`}
                                  value={proj.name}
                                  onChange={(e) =>
                                    updateProject(proj.id, { name: e.target.value })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Tech Stack / Role</label>
                                <input
                                  type="text"
                                  aria-label={`Tech stack for ${proj.name}`}
                                  value={proj.roleOrTech}
                                  onChange={(e) =>
                                    updateProject(proj.id, {
                                      roleOrTech: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Repository / URL</label>
                                <input
                                  type="text"
                                  aria-label={`Link for ${proj.name}`}
                                  value={proj.link}
                                  onChange={(e) =>
                                    updateProject(proj.id, { link: e.target.value })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Year</label>
                                <input
                                  type="text"
                                  aria-label={`Year for ${proj.name}`}
                                  value={proj.date}
                                  onChange={(e) =>
                                    updateProject(proj.id, { date: e.target.value })
                                  }
                                  className={inputClass}
                                />
                              </div>
                            </div>

                            <div>
                              <label className={labelClass}>
                                Project Highlights (one per line)
                              </label>
                              <textarea
                                rows={2}
                                aria-label={`Highlights for ${proj.name}`}
                                value={proj.highlights.join('\n')}
                                onChange={(e) =>
                                  updateProject(proj.id, {
                                    highlights: e.target.value.split('\n'),
                                  })
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sectionId === 'education' && (
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                          {resumeData.education.length} degrees listed
                        </span>
                        <button
                          type="button"
                          onClick={addEducation}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Education
                        </button>
                      </div>

                      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 space-y-5">
                        {resumeData.education.map((edu, eIdx) => (
                          <div
                            key={edu.id}
                            className={eIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                                {edu.institution}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove education ${edu.institution}`}
                                onClick={() => removeEducation(edu.id)}
                                className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="sm:col-span-2">
                                <label className={labelClass}>Institution</label>
                                <input
                                  type="text"
                                  aria-label={`Institution name ${edu.institution}`}
                                  value={edu.institution}
                                  onChange={(e) =>
                                    updateEducation(edu.id, {
                                      institution: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Degree</label>
                                <input
                                  type="text"
                                  aria-label={`Degree for ${edu.institution}`}
                                  value={edu.degree}
                                  onChange={(e) =>
                                    updateEducation(edu.id, {
                                      degree: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Field of Study</label>
                                <input
                                  type="text"
                                  aria-label={`Field of study for ${edu.institution}`}
                                  value={edu.field}
                                  onChange={(e) =>
                                    updateEducation(edu.id, { field: e.target.value })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Honors / GPA</label>
                                <input
                                  type="text"
                                  aria-label={`Honors for ${edu.institution}`}
                                  value={edu.gpaOrHonors}
                                  onChange={(e) =>
                                    updateEducation(edu.id, {
                                      gpaOrHonors: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className={labelClass}>Start Year</label>
                                  <input
                                    type="text"
                                    aria-label={`Start year for ${edu.institution}`}
                                    value={edu.startDate}
                                    onChange={(e) =>
                                      updateEducation(edu.id, {
                                        startDate: e.target.value,
                                      })
                                    }
                                    className={inputClass}
                                  />
                                </div>
                                <div>
                                  <label className={labelClass}>Graduation Year</label>
                                  <input
                                    type="text"
                                    aria-label={`End year for ${edu.institution}`}
                                    value={edu.endDate}
                                    onChange={(e) =>
                                      updateEducation(edu.id, {
                                        endDate: e.target.value,
                                      })
                                    }
                                    className={inputClass}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sectionId === 'skills' && (
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                          {resumeData.skills.length} skill categories
                        </span>
                        <button
                          type="button"
                          onClick={addSkillGroup}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Skill Category
                        </button>
                      </div>

                      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 space-y-5">
                        {resumeData.skills.map((group, gIdx) => (
                          <div
                            key={group.id}
                            className={gIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                                {group.category}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove skill category ${group.category}`}
                                onClick={() => removeSkillGroup(group.id)}
                                className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-2">
                                <label className={labelClass}>Category Name</label>
                                <input
                                  type="text"
                                  aria-label={`Category name ${group.category}`}
                                  value={group.category}
                                  onChange={(e) =>
                                    updateSkillGroup(group.id, {
                                      category: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>
                                  Proficiency (1-5)
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  max={5}
                                  aria-label={`Proficiency level for ${group.category}`}
                                  value={group.level ?? 5}
                                  onChange={(e) =>
                                    updateSkillGroup(group.id, {
                                      level: Number(e.target.value),
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                            </div>

                            <div>
                              <label className={labelClass}>
                                Skills (comma-separated)
                              </label>
                              <input
                                type="text"
                                aria-label={`Skills list for ${group.category}`}
                                value={group.items.join(', ')}
                                onChange={(e) =>
                                  updateSkillGroup(group.id, {
                                    items: e.target.value
                                      .split(',')
                                      .map((s) => s.trim()),
                                  })
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {sectionId === 'certifications' && (
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
                          {resumeData.certifications.length} credentials listed
                        </span>
                        <button
                          type="button"
                          onClick={addCertification}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Credential
                        </button>
                      </div>

                      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 space-y-5">
                        {resumeData.certifications.map((cert, cIdx) => (
                          <div
                            key={cert.id}
                            className={cIdx > 0 ? 'pt-5 space-y-3' : 'space-y-3'}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 truncate">
                                {cert.name}
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove credential ${cert.name}`}
                                onClick={() => removeCertification(cert.id)}
                                className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 inline-flex items-center gap-1 shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-3">
                                <label className={labelClass}>
                                  Certification or Patent Title
                                </label>
                                <input
                                  type="text"
                                  aria-label={`Credential title ${cert.name}`}
                                  value={cert.name}
                                  onChange={(e) =>
                                    updateCertification(cert.id, {
                                      name: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className={labelClass}>Issuing Body</label>
                                <input
                                  type="text"
                                  aria-label={`Issuer for ${cert.name}`}
                                  value={cert.issuer}
                                  onChange={(e) =>
                                    updateCertification(cert.id, {
                                      issuer: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                              <div>
                                <label className={labelClass}>Year</label>
                                <input
                                  type="text"
                                  aria-label={`Year for ${cert.name}`}
                                  value={cert.year}
                                  onChange={(e) =>
                                    updateCertification(cert.id, {
                                      year: e.target.value,
                                    })
                                  }
                                  className={inputClass}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
