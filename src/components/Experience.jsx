import React from 'react';
import { GraduationCap, Users } from 'lucide-react';

export default function Experience() {
  const academicProjects = [
    {
      title: 'Smart Energy-Saving Fan Automation System (IoT)',
      description: 'Developed an automated fan control system for energy efficiency. Implemented temperature and motion-based automation, integrating DHT & PIR sensors with ESP32 to reduce unnecessary energy consumption.',
      tags: ['ESP32', 'DHT SENSOR', 'PIR SENSOR', 'RELAY MODULE'],
    },
    {
      title: 'Browser-Based Phishing Detection Extension',
      description: 'Implemented phishing detection using URL heuristic analysis and IDN Homograph checks. Created a risk scoring system and automated warning notifications for suspicious websites.',
      tags: ['JAVASCRIPT', 'CHROME EXTENSION API', 'HTML', 'CSS'],
    },
  ];

  const involvements = [
    {
      role: 'CHAIRPERSON',
      period: '2025 — 2026',
      organization: 'Informatics Student Association (HMIF UMM)',
      bullets: [
        "Lead and manage the Informatics Student Association for one organizational term, directing all operational decisions.",
        "Oversee the planning, implementation, and evaluation of the organization's programs, activities, and communication."
      ],
    },
    {
      role: 'DIVISION MEMBER',
      period: '2024 — 2025',
      organization: 'Non-Academic Division HMIF UMM',
      bullets: [
        "Served as chairperson of the anniversary event committee; managed event planning, division coordination, budgeting, and scheduling."
      ],
    },
  ];

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <h2 className="experience-section-title reveal">Education & Experience</h2>
        
        {/* Education Highlight Banner */}
        <div className="reveal" style={{ 
          backgroundColor: 'var(--bg-secondary)', 
          border: '1px solid var(--border-color)', 
          padding: '32px', 
          borderRadius: '6px',
          marginBottom: '60px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px'
        }}>
          <div>
            <span className="org-badge" style={{ marginBottom: '8px', display: 'inline-block' }}>EDUCATION</span>
            <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px', fontFamily: 'var(--font-title)' }}>Universitas Muhammadiyah Malang (UMM)</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Bachelor of Informatics Engineering</p>
          </div>
          <div style={{ textAlign: 'left', minWidth: '150px' }}>
            <span className="org-period" style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '600' }}>September 2023 — Current</span>
            <p style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: '600' }}>Kediri, East Java, Indonesia</p>
          </div>
        </div>

        <div className="experience-grid">
          {/* Left Column - Academic Projects */}
          <div className="reveal">
            <h3 className="exp-column-title">
              <GraduationCap size={22} />
              Technical Projects
            </h3>
            <div className="academic-projects-list">
              {academicProjects.map((project) => (
                <div key={project.title} className="project-item">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="tags-container">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Organizational Involvement */}
          <div className="reveal delay-2">
            <h3 className="exp-column-title">
              <Users size={22} />
              Organizational Experience
            </h3>
            <div className="org-list">
              {involvements.map((org) => (
                <div key={org.organization} className="org-item">
                  <div className="org-header">
                    <div className="org-meta-left">
                      <span className="org-badge">{org.role}</span>
                      <h4 className="org-title">{org.organization}</h4>
                    </div>
                    <span className="org-period">{org.period}</span>
                  </div>
                  <ul className="org-bullets">
                    {org.bullets.map((bullet, idx) => (
                      <li key={idx} className="org-bullet">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
