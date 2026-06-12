import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Github, ExternalLink, X } from 'lucide-react';

export default function Works() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const projects = [
    {
      title: 'MVBT UMM Activity Manager',
      category: 'Mobile App • 2024',
      filterType: 'mobile',
      imgSrc: '/neo_capital.png',
      githubLink: 'https://github.com/dafanusa/mvbt-umm-aplikasi.git',
      demoLink: '#',
      description: 'A dedicated mobile application designed for student activity management at Universitas Muhammadiyah Malang. Streamlines check-ins, event coordination, and feedback mechanisms for students and administrators.',
      features: [
        'Real-time student activity and event check-in via QR Code scan.',
        'Push notification system for upcoming events and announcements.',
        'Offline syncing capability for network-resilient local check-ins.',
        'Analytical dashboard for student council to monitor active engagement.'
      ],
      tech: ['Kotlin', 'Android SDK', 'SQLite', 'Retrofit API', 'Firebase Messaging'],
    },
    {
      title: 'Tourism Information Portal',
      category: 'Web Dev • 2023',
      filterType: 'web',
      imgSrc: '/vogue_hub.png',
      githubLink: 'https://github.com/Hanpukssss/portalWisata.git',
      demoLink: '#',
      description: 'An interactive tourism portal promoting local destinations, listing accommodation, mapping routes, and allowing users to leave verified reviews and share personal travel stories.',
      features: [
        'Dynamic map integration showcasing tourist hotspots and directions.',
        'Search and filter functionality by location, budget, and activities.',
        'User-generated reviews, rating metrics, and bookmark/wishlist capability.',
        'Content management system (CMS) for local admin dashboard management.'
      ],
      tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'Village Information Website',
      category: 'Web Dev • 2023',
      filterType: 'web',
      imgSrc: '/desa_pesing_homepage.png',
      githubLink: 'https://github.com/Hanpukssss/website-desa.git',
      demoLink: 'https://pesing.my.id',
      description: 'A responsive administrative and public information portal for local village administration. Designed to digitize administrative paperwork requests, news posts, and resident data registry access.',
      features: [
        'Online administrative request submission with status tracking.',
        'Village announcement board and local news publication engine.',
        'Demographics and registry charts dashboard for public data transparency.',
        'Multi-role access for residents, village staff, and system admin.'
      ],
      tech: ['PHP', 'Laravel', 'Bootstrap 5', 'MySQL', 'ChartJS'],
    },
    {
      title: 'Inventory Management System',
      category: 'Web Dev • 2022',
      filterType: 'web',
      imgSrc: '/inventory_system.png',
      githubLink: 'https://github.com/Hanpukssss/manajemenStok.git',
      demoLink: '#',
      description: 'A robust stock management solution designed for tracking inventory levels, suppliers, stock arrivals, and sales forecasts to prevent over-stocking and supply depletion.',
      features: [
        'Real-time stock alert thresholds triggering automated warnings.',
        'Supplier management portal and incoming order logging.',
        'Detailed analytical charts showing sales and inventory value curves.',
        'PDF invoice and receipt generation for transactions.'
      ],
      tech: ['JavaScript', 'Express.js', 'EJS Templates', 'MongoDB', 'CSS3 Grid'],
    },
  ];

  const filteredProjects = projects.filter(
    (p) => filter === 'all' || p.filterType === filter
  );

  return (
    <section className="section works-section" id="works">
      <div className="container">
        <div className="works-header reveal">
          <div className="works-headline">
            <h2>Selected Works</h2>
            <p>A curated collection of projects that define my development journey.</p>
          </div>
          <a
            href="https://github.com/Hanpukssss?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="works-link"
          >
            VIEW ALL PROJECTS
          </a>
        </div>

        {/* Project Filters */}
        <div className="filter-container reveal">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web Development
          </button>
          <button
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile App
          </button>
        </div>

        <div className="works-grid">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.title}
              className={`work-card reveal delay-${(idx % 4) + 1}`}
              onClick={() => setSelectedProject(project)}
              style={{ cursor: 'pointer' }}
            >
              <div className="work-img-container">
                <img
                  src={project.imgSrc}
                  alt={project.title}
                  className="work-img"
                  loading="lazy"
                />
                <div className="work-overlay">
                  <div className="work-info">
                    <span className="work-category">{project.category}</span>
                    <h3 className="work-title">{project.title}</h3>
                    <div
                      className="work-links"
                      style={{ display: 'flex', gap: '12px', marginTop: '16px' }}
                    >
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={14} />
                        Code
                      </a>
                      {project.demoLink !== '#' && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-action-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={14} />
                          {project.title === 'Village Information Website' ? 'Website' : 'Demo'}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal Overlay */}
      {selectedProject && createPortal(
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="modal-body">
              <div className="modal-img-container">
                <img
                  src={selectedProject.imgSrc}
                  alt={selectedProject.title}
                  className="modal-img"
                />
              </div>
              <div className="modal-meta">
                <div className="modal-title-group">
                  <span className="modal-category">{selectedProject.category}</span>
                  <h2 className="modal-title">{selectedProject.title}</h2>
                </div>
                <div className="modal-links">
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '8px 16px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Github size={14} />
                    Code
                  </a>
                  {selectedProject.demoLink !== '#' && (
                    <a
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      <ExternalLink size={14} />
                      {selectedProject.title === 'Village Information Website' ? 'Website Resmi' : 'Website'}
                    </a>
                  )}
                </div>
              </div>

              <p className="modal-description">{selectedProject.description}</p>

              <h3 className="modal-section-title">Key Features</h3>
              <ul className="modal-features-list">
                {selectedProject.features.map((feat, i) => (
                  <li key={i} className="modal-feature-item">
                    {feat}
                  </li>
                ))}
              </ul>

              <h3 className="modal-section-title">Technologies</h3>
              <div className="modal-tech-list">
                {selectedProject.tech.map((t, i) => (
                  <span key={i} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
