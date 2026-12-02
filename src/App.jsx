import { 
  FaDocker, FaBars, FaTimes, FaGithub, FaLinkedin, FaInstagram, 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaAws, FaLinux,
  FaGraduationCap, FaUserCircle, FaTerminal, FaShieldAlt,
  FaGitAlt, FaSync, FaChartLine, FaLock, FaBriefcase,
  FaCalendarAlt, FaCheckCircle, FaCodeBranch, FaMedal,
  FaCertificate, FaExternalLinkAlt
} from "react-icons/fa";
import { 
  SiKubernetes, SiTerraform, SiGithubactions, SiGrafana, SiPrometheus, SiHelm 
} from "react-icons/si";
import { useState } from "react";
import "./App.css";
import profile from "./assets/profile.png";

const App = () => {
  const [open, setOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const skills = [
    { name: "Kubernetes", icon: <SiKubernetes color="#326CE5" /> },
    { name: "Docker", icon: <FaDocker color="#2496ED" /> },
    { name: "Helm", icon: <SiHelm color="#0F1689" /> },
    { name: "ArgoCD", icon: <FaSync color="#EF7B4D" /> }, 
    { name: "GitHub Actions", icon: <SiGithubactions color="#2088FF" /> },
    { name: "Terraform", icon: <SiTerraform color="#844FBA" /> },
    { name: "AWS", icon: <FaAws color="#FF9900" /> },
    { name: "Linux", icon: <FaLinux color="#FCC624" /> },
    { name: "Bash/Shell", icon: <FaTerminal color="#4EAA25" /> },
    { name: "Git", icon: <FaGitAlt color="#F05032" /> }, 
    { name: "Prometheus", icon: <SiPrometheus color="#E6522C" /> },
    { name: "Grafana", icon: <SiGrafana color="#F46800" /> },
    { name: "Dynatrace", icon: <FaChartLine color="#1496FF" /> }, 
    { name: "Trivy", icon: <FaLock color="#008000" /> }, 
    { name: "SonarQube", icon: <FaShieldAlt color="#4E9BCD" /> } 
  ];

  const experiences = [
    {
      role: "DevOps Engineer",
      company: "CGI",
      period: "Present",
      type: "Full-Time",
      highlights: [
        "Architecting and maintaining automated CI/CD pipelines using GitHub Actions to streamline software releases.",
        "Managing Kubernetes clusters—optimizing Pods, Deployments, and ConfigMaps for high availability.",
        "Implementing Pull-based GitOps workflows with ArgoCD and dynamic Helm charts for automated self-healing.",
        "Automating cloud infrastructure with Terraform & Bash, integrating DevSecOps tools (Trivy, SonarQube)."
      ],
      tech: ["Kubernetes", "ArgoCD", "Terraform", "GitHub Actions", "Helm", "Trivy", "SonarQube"]
    },
    {
      role: "Application Support Engineer (SRE Focus)",
      company: "CGI",
      period: "Previous Role",
      type: "Full-Time",
      highlights: [
        "Provided 24/7 L2 production support for critical financial applications, resolving P1–P3 incidents within strict SLAs.",
        "Monitored system performance and infrastructure health using Dynatrace and Grafana.",
        "Performed deep log analysis and SQL data validation to drive rapid Root Cause Analysis (RCA).",
        "Automated repetitive operational workflows using Linux Bash scripting, reducing manual toil."
      ],
      tech: ["Linux", "Bash Scripting", "Dynatrace", "Grafana", "SQL", "Incident Management"]
    }
  ];

  const featuredProjects = [
    {
      title: "End-to-End DevSecOps GitOps Pipeline",
      subtitle: "Three-Tier Application (React.js, Node.js, MongoDB) on Kubernetes",
      github: "https://github.com/gmalo1998",
      highlights: [
        "Authored dynamic Helm charts (values.yaml, _helpers.tpl) for multi-environment deployments.",
        "Automated container image tag updates inside GitOps repos using 'yq'.",
        "Configured ArgoCD Sync Waves for ordered deployment sequencing and initContainers for resilient startup."
      ],
      tech: ["Docker", "Kubernetes", "Helm", "ArgoCD", "GitHub Actions", "Prometheus", "GitOps"]
    }
  ];

  const awards = [
    {
      title: "Bronze Award",
      issuer: "CGI",
      date: "2025",
      badge: "Achievement",
      desc: "Recognized for consistent production reliability, rapid incident resolution, and driving operational automation."
    }
  ];

  const certifications = [
    {
      title: "Generative AI Mastermind",
      issuer: "Outskill",
      date: "2025",
      badge: "AI & Automation",
      link: "#"
    },
    {
      title: "JavaScript (Basic)",
      issuer: "HackerRank",
      date: "2024",
      badge: "Programming",
      link: "#"
    },
    {
      title: "Java (Beginner)",
      issuer: "HackerRank",
      date: "2024",
      badge: "Programming",
      link: "#"
    }
  ];

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitStatus("Sending...");
    
    const formData = new FormData(event.target);
    formData.append("access_key", "3a739bd8-a4d7-49ef-99cf-8f3eb7f794f7");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("Message Sent Successfully! ✅");
        event.target.reset();
        setTimeout(() => {
          setSubmitStatus("");
        }, 5000);
      } else {
        setSubmitStatus("Error: " + data.message);
      }
    } catch (error) {
      setSubmitStatus("Something went wrong! Please try again.");
    }
  };

  return (
    <div className="container">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">My<span>Portfolio</span></h2>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
          <li><a href="#experience" onClick={() => setOpen(false)}>Experience</a></li>
          <li><a href="#certifications" onClick={() => setOpen(false)}>Awards</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>

        <div className="menu" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

     {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="status-dot"></span>
            Open to DevOps & SRE Opportunities
          </div>

          <h1>
            Hi, I’m <span className="gradient-text">Ganesh Malo</span>
          </h1>

          <h2 className="hero-role">
            <span className="terminal-prefix">&gt;_</span> DevOps & SRE Engineer
          </h2>

          <p>
            Combining deep production troubleshooting with cloud-native automation. 
            I build scalable, secure, and self-healing infrastructure using Kubernetes, Terraform, and GitOps.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Let's Connect</a>
            <a href="#experience" className="btn btn-secondary">View Projects</a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>4.5+</strong>
              <span>Years in IT</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>K8s & AWS</strong>
              <span>Cloud-Native</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>GitOps</strong>
              <span>CI/CD & IaC</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-wrapper">
            <div className="blob"></div>
            <img src={profile} alt="Ganesh Malo" className="profile-img" />

            {/* Floating DevOps Badges */}
            <div className="floating-badge badge-k8s">
              <SiKubernetes color="#326CE5" /> K8s
            </div>
            <div className="floating-badge badge-aws">
              <FaAws color="#FF9900" /> AWS
            </div>
            <div className="floating-badge badge-docker">
              <FaDocker color="#2496ED" /> Docker
            </div>
          </div>

          <div className="social-icons">
            <a href="https://www.linkedin.com/in/ganesh-malo-859a55211/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/gmalo1998" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/mr_malo3?utm_source=qr&igsh=YzA5cWN5dWVnd2U4" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="mailto:malo.ganesh98@gmail.com?subject=Contact from Portfolio&body=Hi Ganesh, I want to connect with you" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <h2>About me</h2>
        <p className="about-subtitle">
          With over 4.5+ years of progressive IT experience, I bridge the gap between operations and automation. My roots in Application Support give me a unique edge in DevOps—I know exactly how systems break in production, which makes me better at troubleshooting logs, performing RCAs, and building resilient GitOps pipelines. I am passionate about utilizing Kubernetes, Terraform, and CI/CD tools to turn tedious manual workflows into seamless, highly available solutions.
        </p>

        <div className="cards">
          <div className="card">
            <FaGraduationCap className="card-icon" />
            <h3>Education</h3>
            <div className="card-content">
              <h4>B.Tech in Electronics & Communication</h4>
              <span className="date">2018 - 2022 | CGPA: 8.54</span>
              <p>Saroj Mohan Institute of Technology, Hooghly</p>
            </div>
          </div>

          <div className="card">
            <FaUserCircle className="card-icon" />
            <h3>Personal Info</h3>
            <div className="card-content">
              <p><strong>Location:</strong> West Bengal, India</p>
              <p><strong>Languages:</strong> English, Bengali, Hindi</p>
              <p className="hobbies">
                <strong>Beyond the Terminal:</strong> When I'm not writing Terraform scripts or debugging Pods, I'm usually learning new cloud technologies, exploring the latest DevOps trends, or indulging in my love for music and travel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills" id="skills">
        <h2>Professional Skills</h2>
        <div className="skill-grid">
          {skills.map((s) => (
            <div className="skill" key={s.name}>
              <span className="skill-icon">{s.icon}</span>
              {s.name}
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & PROJECTS */}
      <section className="experience" id="experience">
        <h2>Experience & Projects</h2>
        <p className="section-subtitle">My professional journey in DevOps, SRE, and Cloud-Native automation</p>

        {/* WORK EXPERIENCE TIMELINE */}
        <div className="exp-subsection">
          <h3 className="subsection-title">
            <FaBriefcase className="sub-icon" /> Work Experience
          </h3>

          <div className="timeline">
            {experiences.map((exp, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h4 className="exp-role">{exp.role}</h4>
                      <span className="exp-company">{exp.company}</span>
                    </div>
                    <span className="exp-period">
                      <FaCalendarAlt /> {exp.period}
                    </span>
                  </div>

                  <ul className="exp-highlights">
                    {exp.highlights.map((point, i) => (
                      <li key={i}>
                        <FaCheckCircle className="bullet-icon" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tech">
                    {exp.tech.map((t, i) => (
                      <span className="tech-tag" key={i}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURED PROJECTS */}
        <div className="exp-subsection">
          <h3 className="subsection-title">
            <FaCodeBranch className="sub-icon" /> Featured Projects
          </h3>

          <div className="featured-grid">
            {featuredProjects.map((proj, index) => (
              <div className="featured-card" key={index}>
                <div className="featured-header">
                  <div>
                    <h4 className="exp-role">{proj.title}</h4>
                    <p className="featured-subtitle">{proj.subtitle}</p>
                  </div>
                  <a 
                    href={proj.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="github-link"
                    title="View on GitHub"
                  >
                    <FaGithub /> Code
                  </a>
                </div>

                <ul className="exp-highlights">
                  {proj.highlights.map((point, i) => (
                    <li key={i}>
                      <FaCheckCircle className="bullet-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech">
                  {proj.tech.map((t, i) => (
                    <span className="tech-tag" key={i}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & AWARDS */}
      <section className="certifications" id="certifications">
        <h2>Certifications & Awards</h2>
        <p className="section-subtitle">Verified credentials, recognitions, and continuous learning milestones</p>

        <div className="cert-grid">
          {/* AWARDS */}
          {awards.map((award, index) => (
            <div className="cert-card award-card" key={`award-${index}`}>
              <div className="cert-top">
                <div className="cert-icon-box award-icon-box">
                  <FaMedal />
                </div>
                <span className="cert-badge award-badge">{award.badge}</span>
              </div>

              <h3 className="cert-title">{award.title}</h3>
              <p className="cert-issuer">{award.issuer} • <span>{award.date}</span></p>
              <p className="award-desc">{award.desc}</p>
            </div>
          ))}

          {/* CERTIFICATIONS */}
          {certifications.map((cert, index) => (
            <div className="cert-card" key={`cert-${index}`}>
              <div className="cert-top">
                <div className="cert-icon-box">
                  <FaCertificate />
                </div>
                <span className="cert-badge">{cert.badge}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer} • <span>{cert.date}</span></p>

              {cert.link && cert.link !== "#" && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-link"
                >
                  View Credential <FaExternalLinkAlt />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <h2>Get in touch</h2>

        <div className="contact-box">
          <div className="contact-info">
            <p><FaEnvelope/> malo.ganesh98@gmail.com</p>
            <p><FaPhone/> +91-9382948782</p>
            <p><FaMapMarkerAlt/> West Bengal, India</p>
          </div>

          <form onSubmit={onSubmit} className="form">
            <input type="text" name="name" placeholder="Name" required />
            <input type="email" name="email" placeholder="Email" required />
            <textarea name="message" placeholder="Message" required></textarea>
            <button type="submit">Submit</button>
            
            {submitStatus && (
              <p style={{ color: "#34d399", marginTop: "10px", fontWeight: "bold" }}>
                {submitStatus}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <h2 className="logo">My<span>Portfolio</span></h2>
          
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#certifications">Awards</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/ganesh-malo-859a55211/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/gmalo1998" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://www.instagram.com/mr_malo3?utm_source=qr&igsh=YzA5cWN5dWVnd2U4" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="mailto:malo.ganesh98@gmail.com?subject=Contact from Portfolio&body=Hi Ganesh, I want to connect with you"><FaEnvelope /></a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ganesh Malo. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};

export default App;