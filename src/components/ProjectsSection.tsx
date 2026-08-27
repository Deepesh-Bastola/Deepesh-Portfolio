import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Axiom Tech Solution',
    category: 'CEO / FOUNDER / TECHNOLOGY VENTURE',
    description:
      'Founded and leads a technology solutions venture, driving overall strategy, product direction, and delivery across client engagements.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'Business Strategy',
      'Product Direction',
      'Team Leadership',
      'Client Delivery',
    ],
    metrics: [
      { label: 'ROLE', value: 'CEO / Founder' },
      { label: 'STATUS', value: '2025 – Present' },
      { label: 'FOCUS', value: 'Tech Solutions' },
    ],
  },
  {
    number: '02',
    title: 'Fluffy Forms',
    category: 'FOUNDER / SMALL BUSINESS BRAND',
    description:
      'Built a small business from the ground up, creating innovative pipe-cleaner bouquets and decorative items. Manages monthly theme-based marketing strategies, product cataloguing, and digital brand presence.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'Brand Strategy',
      'Content Creation',
      'Product Catalog',
      'Digital Marketing',
    ],
    metrics: [
      { label: 'ROLE', value: 'Founder' },
      { label: 'STATUS', value: '2025 – Present' },
      { label: 'FOCUS', value: 'Brand & Growth' },
    ],
  },
  {
    number: '03',
    title: 'Freelance Work',
    category: 'FREELANCER / MARKETING & IT',
    description:
      'Delivers digital marketing, IT support, and development work for clients across multiple industries, adapting strategy and execution to each project\u2019s needs.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'Digital Marketing',
      'IT Support',
      'Web Development',
      'Client Management',
    ],
    metrics: [
      { label: 'ROLE', value: 'Freelancer' },
      { label: 'STATUS', value: '2022 – Present' },
      { label: 'FOCUS', value: 'Multi-Industry' },
    ],
  },
  {
    number: '04',
    title: 'Oriflame Digital Growth Campaigns',
    category: 'DIGITAL MARKETING / GROWTH STRATEGY',
    description:
      'Designed and executed data-driven marketing campaigns across social platforms, using PPC advertising, A/B testing, and analytics to optimize reach, engagement, and conversion rates.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'PPC Advertising',
      'Social Media Strategy',
      'SEO & Analytics',
      'A/B Testing',
      'Landing Page Optimization',
    ],
    metrics: [
      { label: 'COMPANY', value: 'Oriflame Nepal' },
      { label: 'PERIOD', value: 'Apr 2022 – Apr 2025' },
      { label: 'FOCUS', value: 'ROI & Conversion' },
    ],
  },
  {
    number: '05',
    title: 'IT & Development Operations',
    category: 'IT SUPERVISION / SOFTWARE TEAM LEADERSHIP',
    description:
      'Maintained servers and network infrastructure while supervising the software development team, overseeing the full SDLC from planning through deployment and ensuring project delivery.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'System Administration',
      'Network Troubleshooting',
      'SDLC Management',
      'Security & Patching',
    ],
    metrics: [
      { label: 'COMPANY', value: 'Advance Group Pvt. Ltd.' },
      { label: 'PERIOD', value: '2021 – 2025' },
      { label: 'FOCUS', value: 'Reliability & Delivery' },
    ],
  },
  {
    number: '06',
    title: 'Your Next Project',
    category: 'ADD YOUR PROJECT HERE',
    description:
      'This is an open slot \u2014 replace this title, category, and description with details of a new project, then update the tech tags, metrics, and link below.',
    githubUrl: 'https://www.linkedin.com/in/deepesh-bastola',
    tech: [
      'Tech Tag 1',
      'Tech Tag 2',
      'Tech Tag 3',
    ],
    metrics: [
      { label: 'ROLE', value: 'Your Role' },
      { label: 'STATUS', value: 'Your Timeline' },
      { label: 'FOCUS', value: 'Your Focus' },
    ],
  },
];

const emptyProject = {
  title: '',
  category: '',
  description: '',
  githubUrl: '',
  tech: '',
  role: '',
  status: '',
  focus: '',
};

export const ProjectsSection: React.FC = () => {
  const [projectList, setProjectList] = useState<Project[]>(projects);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formProject, setFormProject] = useState(emptyProject);

  useEffect(() => {
    const savedProjects = localStorage.getItem('deepesh-portfolio-projects');
    if (savedProjects) {
      setProjectList(JSON.parse(savedProjects) as Project[]);
    }
  }, []);

  const handleProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newProject: Project = {
      number: String(projectList.length + 1).padStart(2, '0'),
      title: formProject.title.trim(),
      category: formProject.category.trim(),
      description: formProject.description.trim(),
      githubUrl: formProject.githubUrl.trim(),
      tech: formProject.tech.split(',').map((item) => item.trim()).filter(Boolean),
      metrics: [
        { label: 'ROLE', value: formProject.role.trim() },
        { label: 'STATUS', value: formProject.status.trim() },
        { label: 'FOCUS', value: formProject.focus.trim() },
      ],
    };

    const updatedProjects = [...projectList, newProject];
    setProjectList(updatedProjects);
    localStorage.setItem('deepesh-portfolio-projects', JSON.stringify(updatedProjects));
    setFormProject(emptyProject);
    setIsFormOpen(false);
  };

  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <div className="mt-6 md:mt-0 md:text-right">
            <p
              className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm leading-relaxed mb-5"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
            </p>
            <button
              type="button"
              onClick={() => setIsFormOpen((open) => !open)}
              className="inline-flex items-center gap-3 border border-[#D4AF37] px-5 py-3 text-[10px] font-medium tracking-[0.24em] uppercase text-[#F7E7C4] transition-colors hover:bg-[#D4AF37] hover:text-black"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>{isFormOpen ? 'CLOSE FORM' : 'ADD PROJECT'}</span>
              <span aria-hidden="true">{isFormOpen ? '−' : '+'}</span>
            </button>
          </div>
        </motion.div>

        {isFormOpen && (
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleProjectSubmit}
            className="mb-12 border border-[#8C6D4F]/50 bg-[#0E0C0A] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {[
                ['title', 'Project title', true],
                ['category', 'Category', true],
                ['githubUrl', 'Project or LinkedIn URL', true],
                ['tech', 'Tech stack (comma separated)', true],
                ['role', 'Role', true],
                ['status', 'Status or timeline', true],
                ['focus', 'Focus', true],
              ].map(([field, label, required]) => (
                <label key={field as string} className="flex flex-col gap-2">
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#D4AF37]">{label as string}</span>
                  <input
                    required={required as boolean}
                    value={formProject[field as keyof typeof formProject]}
                    onChange={(event) => setFormProject({ ...formProject, [field as string]: event.target.value })}
                    className="border border-[#8C6D4F]/50 bg-[#050403] px-3 py-3 text-sm text-[#EAD8C7] outline-none transition-colors placeholder:text-[#6E6258] focus:border-[#D4AF37]"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                </label>
              ))}
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#D4AF37]">Description</span>
                <textarea
                  required
                  rows={4}
                  value={formProject.description}
                  onChange={(event) => setFormProject({ ...formProject, description: event.target.value })}
                  className="resize-y border border-[#8C6D4F]/50 bg-[#050403] px-3 py-3 text-sm text-[#EAD8C7] outline-none transition-colors placeholder:text-[#6E6258] focus:border-[#D4AF37]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 border border-[#D4AF37] bg-[#D4AF37] px-6 py-3 text-[10px] font-medium tracking-[0.24em] uppercase text-black transition-colors hover:bg-transparent hover:text-[#F7E7C4]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              SAVE PROJECT
            </button>
          </motion.form>
        )}

        {/* React Bits Stacking Deck */}
        {/* React Bits Stacking Deck */}
<ScrollStack
  itemDistance={20}
  itemScale={0.035}
  itemStackDistance={28}
  stackPosition="15%"
  scaleEndPosition="6%"
  baseScale={0.88}
  useWindowScroll={true}
>
          {projectList.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON LINKEDIN</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;