import React from 'react';
import { Code, Server, Database, Terminal } from 'lucide-react';

export default function About() {
  const expertise = [
    {
      title: 'Web Development',
      description: 'Building modern backend and frontend web solutions using Laravel, PHP, JavaScript, SQL, Bootstrap, Tailwind, and React.',
      icon: <Code size={20} />,
    },
    {
      title: 'Mobile Development',
      description: 'Designing and building responsive, cross-platform mobile applications for Android using Flutter, GetX, Supabase, and Hive.',
      icon: <Server size={20} />,
    },
    {
      title: 'Database & Backend',
      description: 'Designing database architectures and API integrations using MySQL, Supabase, REST APIs, and Local Databases (Hive/SharedPrefs).',
      icon: <Database size={20} />,
    },
    {
      title: 'Cybersecurity',
      description: 'Performing vulnerability assessments, penetration testing, and security checks using Kali Linux, OWASP guidelines, SQLMap, and WPScan.',
      icon: <Terminal size={20} />,
    },
  ];

  return (
    <section className="section about-section" id="expertise">
      <div className="container">
        <div className="about-layout reveal" id="about">
          <div className="about-title-container">
            <h2>About Me</h2>
            <div className="title-line"></div>
          </div>
          <div>
            <p className="about-text">
              I am a results-driven Informatics Engineering student at Universitas Muhammadiyah Malang with hands-on experience in web development, mobile application development, cybersecurity, and IoT projects. Skilled in building software solutions and eager to apply technical skills to professional environments.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {expertise.map((item, idx) => (
            <div key={item.title} className={`skill-card reveal delay-${idx + 1}`}>
              <div className="skill-icon-container">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
