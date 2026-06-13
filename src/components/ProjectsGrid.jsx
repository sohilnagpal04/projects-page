import React, { useState, useMemo } from 'react';
import { Github, Search, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PROJECTS = [
  {
    title: 'Energy-Efficient IoT Forest Monitoring System',
    description:
      'Distributed embedded monitoring system using Arduino Feather M0 microcontrollers and LoRa communication for remote environmental data collection.',
    technologies: ['Python', 'Arduino', 'LoRa', 'Raspberry Pi', 'Flask', 'SQLite'],
    highlights: [
      'Integrated environmental sensors for temperature, humidity, and voltage monitoring',
      'Built Flask backend for real-time telemetry data ingestion and processing',
      'Developed Raspberry Pi dashboard for system health monitoring',
      'Designed SQLite schema for time-series environmental data storage',
    ],
    year: '2025',
    githubUrl: 'https://github.com/sohilnagpal04/SIT724-Forest-Fire-Monitoring',
    category: 'IoT',
  },
  {
    title: 'Sustainable Mushroom Production System',
    description:
      'MERN-stack monitoring platform for real-time greenhouse environmental monitoring and automation with solar-powered IoT integration.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'IoT', 'MQTT', 'Solar Energy'],
    highlights: [
      'Integrated IoT sensors with MQTT pipelines for real-time data streaming',
      'Implemented backend APIs with MongoDB for secure environmental data storage',
      'Developed automation logic for greenhouse climate control',
      'Built responsive web interface for monitoring and control',
    ],
    year: '2023',
    githubUrl: 'https://github.com/sohilnagpal04',
    category: 'Full-Stack',
  },
  {
    title: 'Smart Shopping Store Management System',
    description:
      'Python-based embedded retail automation system running on Raspberry Pi to support smart checkout workflows and real-time inventory management.',
    technologies: ['Python', 'Raspberry Pi', 'Embedded Systems', 'GUI Development'],
    highlights: [
      'Developed GUI interface for real-time product detection and billing',
      'Implemented software logic for hardware sensor integration',
      'Designed system architecture integrating embedded components',
      'Built dynamic billing system with automatic price calculation',
    ],
    year: '2022',
    githubUrl: 'https://github.com/sohilnagpal04',
    category: 'Embedded',
  },
  {
    title: 'OpenCV Bin Picking Challenge (BPC)',
    description:
      'Contributed to a global robotics competition focused on 6DoF object pose estimation for robotic grasping using ROS2 and Docker-based pipeline.',
    technologies: ['Python', 'C++', 'ROS2', 'Docker', 'Computer Vision', 'OpenCV'],
    highlights: [
      'Developed perception pipeline for 6DoF object pose estimation',
      'Implemented ROS2 nodes for robotic grasping coordination',
      'Optimised Docker-based deployment for competition environment',
      'Integrated computer vision algorithms for object detection',
    ],
    year: '2024',
    githubUrl: 'https://github.com/sohilnagpal04',
    category: 'Robotics',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'Responsive portfolio built with React, Tailwind CSS, and deployed on GitHub Pages. Features dark mode, scroll animations, and EmailJS contact form.',
    technologies: ['React', 'Tailwind CSS', 'GitHub Pages', 'EmailJS'],
    highlights: [
      'Dark/light mode with system preference detection',
      'Scroll-reveal animations using IntersectionObserver',
      'Contact form powered by EmailJS with validation',
      'Fully responsive across mobile, tablet, and desktop',
    ],
    year: '2025',
    githubUrl: 'https://github.com/sohilnagpal04/portfolio',
    liveUrl: 'https://sohilnagpal.com',
    category: 'Full-Stack',
  },
  {
    title: 'AI Business Insights Tool',
    description:
      'Streamlit web app that turns raw business CSV data into clear, actionable intelligence — powered by scikit-learn anomaly detection and the Anthropic Claude API with real-time streaming responses.',
    technologies: ['Python', 'Streamlit', 'Anthropic Claude API', 'scikit-learn', 'pandas', 'NumPy'],
    highlights: [
      'Isolation Forest anomaly detection automatically flags unusual rows in any CSV',
      'Claude API streaming generates executive summaries and strategic recommendations',
      'Interactive chat interface lets users query their dataset in plain English',
      'Auto-generated distribution charts and correlation analysis across 4 result tabs',
    ],
    year: '2025',
    githubUrl: 'https://github.com/sohilnagpal04/ai-insights-tool',
    category: 'AI/ML',
  },
  {
    title: 'Job Application Tracker',
    description:
      'Local dashboard to track every job application from first submit through to offer or rejection, with inline status updates, notes, PDF quick-links, and a full analytics view.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'SQLite', 'concurrently'],
    highlights: [
      'Live stats bar showing total, active, interview, and offer counts',
      'Inline status dropdowns and auto-saving notes directly in the table',
      'Pipeline, monthly, and analytics views for application trends',
      'PDF quick-links serve local resume and cover letter files via Express',
    ],
    year: '2026',
    githubUrl: 'https://github.com/sohilnagpal04/job-tracker',
    category: 'Full-Stack',
  },
  {
    title: 'Life Manager',
    description:
      'Next.js personal productivity hub with modules for jobs, tasks, habits, and daily planning — backed by a Drizzle ORM database and built with TypeScript throughout.',
    technologies: ['Next.js', 'TypeScript', 'Drizzle ORM', 'Tailwind CSS', 'SQLite'],
    highlights: [
      'Modular app architecture with dedicated sections for jobs, tasks, and habits',
      'Type-safe database layer using Drizzle ORM with SQLite',
      'Server components and App Router for fast, incremental page loads',
      'Unified dashboard bringing all life-management tools into one interface',
    ],
    year: '2026',
    githubUrl: 'https://github.com/sohilnagpal04/life-manager',
    category: 'Full-Stack',
  },
];

const CATEGORIES = ['All', 'IoT', 'Full-Stack', 'Embedded', 'Robotics', 'AI/ML'];

const categoryColors = {
  IoT:          'bg-cyan-50 text-cyan-600 border-cyan-300 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/30',
  'Full-Stack': 'bg-violet-50 text-violet-600 border-violet-300 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/30',
  Embedded:     'bg-amber-50 text-amber-600 border-amber-300 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/30',
  Robotics:     'bg-emerald-50 text-emerald-600 border-emerald-300 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30',
  'AI/ML':      'bg-rose-50 text-rose-600 border-rose-300 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/30',
};

const ProjectCard = ({ project, index }) => {
  const [ref, visible] = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={`glass-card rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[project.category]}`}>
          {project.category}
        </span>
        <span className="text-gray-400 dark:text-gray-500 text-sm">{project.year}</span>
      </div>

      <h3 className="text-gray-900 dark:text-white text-xl font-bold mb-3">{project.title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

      <ul className="space-y-2 mb-5 flex-grow">
        {project.highlights.map((h, idx) => (
          <li key={idx} className="text-gray-500 dark:text-gray-400 text-sm flex items-start">
            <span className="text-cyan-500 dark:text-cyan-400 mr-2 mt-0.5">▸</span>
            {h}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.technologies.map((tech, idx) => (
          <span
            key={idx}
            className="text-xs px-2.5 py-1 rounded-md border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-400 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-50 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/10 px-4 py-2 rounded-lg transition-all"
          >
            <Github size={15} /> View Code
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400 border border-violet-300 dark:border-violet-500/30 hover:border-violet-500 hover:bg-violet-50 dark:hover:border-violet-400 dark:hover:bg-violet-500/10 px-4 py-2 rounded-lg transition-all"
          >
            <ExternalLink size={15} /> Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

const ProjectsGrid = ({ onTotalChange }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  React.useEffect(() => {
    if (onTotalChange) onTotalChange(PROJECTS.length);
  }, [onTotalChange]);

  return (
    <section className="pb-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm px-4 py-1.5 rounded-full border font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-cyan-500 text-white border-cyan-500 dark:bg-cyan-500 dark:border-cyan-500'
                    : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-600 dark:hover:border-cyan-500/50 dark:hover:text-cyan-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative sm:ml-auto w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-400 dark:focus:border-cyan-500/50 transition-colors"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-400 dark:text-gray-600">
            <p className="text-lg font-medium">No projects found</p>
            <p className="text-sm mt-1">Try a different category or search term</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsGrid;
