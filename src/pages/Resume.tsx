import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/AnimatedText";
import PrintableResume from "@/components/PrintableResume";
import SkillsSection from "@/components/SkillsSection";
import {
  Briefcase,
  GraduationCap,
  Code,
  Award,
  CheckCircle2,
  Brain,
  Cpu,
  Database,
  Globe,
  GitBranch,
  Palette,
  Wrench,
  Target,
  Bot,
} from "lucide-react";

const Resume = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeTab, setActiveTab] = useState("skills");

  const education = [
    {
      institution: "Pangasinan State University, Urdaneta City",
      degree: "Bachelor of Science in Information Technology",
      field: "Web and Mobile Technologies",
      duration: "2019 - 2023",
      gpa: "3.17 / 4.00",
      location: "Urdaneta City, Pangasinan, Philippines",
    },
    {
      institution: "PHINMA-UPANG COLLEGE URDANETA",
      degree: "TVL Strand",
      field: "ICT (Information and Communication Technology)",
      duration: "2017 - 2019",
      gpa: "95",
      location: "Urdaneta City, Pangasinan, Philippines",
    },
  ];

  const experience = [
    {
      position: "Webpage Support",
      company: "Truegenics Pte. Ltd.",
      duration: "July 2025 - December 2025",
      description:
        "Contract web support role building and maintaining marketing funnel pages for Truegenics Pte. Ltd.",
      responsibilities: [
        "Built 5+ customer-facing funnel pages daily, including sales, upsell, promo, and checkout pages, using HTML and CSS",
        "Debugged live pages for non-technical teammates, fixing layout breaks, form errors, and cross-browser issues",
        "Ran pre-publish QA across devices and browsers, and supported UAT and split-test page setups",
      ],
    },
    {
      position: "Front End Developer",
      company: "Inchcape Digital",
      duration: "October 2023 - April 2025",
      description:
        "Front-end developer building white-label e-commerce platforms for international automotive brands at Inchcape Digital.",
      responsibilities: [
        "Built customer-facing features for white-label automotive e-commerce platforms using ReactJS, JavaScript, HTML, CSS, Material UI, and KendoReact",
        "Delivered a full client roadmap one month ahead of schedule by resolving bugs early and completing UI/UX handovers on time",
        "Took part in Agile Scrum ceremonies and backlog refinement, using JIRA, Confluence, Git, GitHub, and GitLab",
      ],
    },
    {
      position: "Information Technology Intern",
      company: "Bureau of Internal Revenue",
      duration: "March 2023 - July 2023",
      description:
        "Supported daily operations at the Bureau of Internal Revenue through citizen assistance, digital record keeping, and video production.",
      responsibilities: [
        "Guided citizens through 500+ daily paper-based transactions, ensuring accurate routing and requirements",
        "Updated and maintained digital records in Microsoft Excel to keep data accurate and organized",
        "Edited videos for official internal use, taking initiative beyond core internship tasks",
      ],
    },
    {
      position: "Capstone Project: Front End Developer & Team Leader",
      company: "Pangasinan State University",
      duration: "September 2022 - August 2023",
      description:
        "Developed and maintained web applications using React.js and Node.js. Collaborated with senior developers to implement new features and fix bugs.",
      responsibilities: [
        "Led a team of 5 through the full Agile Scrum lifecycle as Team Leader and front-end developer",
        "Owned the UI/UX design and built the front-end using HTML, CSS, Bootstrap, and Vue.js",
        "Delivered Kanban boards, Gantt charts, and deadline reminders, validated through the System Usability Scale",
      ],
    },
  ];

  const projects = [
    {
      title: "Project Management System - Urdaneta City Campus",
      description:
        "Developed a web-based Project Management System to help PSU-Urdaneta City Campus departments manage research, extension, and income-generating projects more efficiently.",
      technologies: [
        "PHP",
        "Laravel",
        "Vue.js",
        "MySQL",
        "Web Dev",
        "Project Management",
        "Scrum",
      ],
      duration: "09/2022 - 08/2023",
      type: "Capstone Project",
      accomplishments: [
        "Replaced manual, communication-heavy processes with task tracking, Kanban boards, and Gantt charts",
        "Added deadline reminders for deans, chairpersons, faculty, and staff",
        "Validated the system through the System Usability Scale (SUS) and presented it to university stakeholders",
      ],
    },
    {
      title: "Baguio City Travel App UI Kit",
      description:
        "Designed a mobile travel app UI kit for exploring Baguio City, with clean layouts and modern typography.",
      technologies: [
        "Figma",
        "UI/UX Design",
        "Prototyping",
        "Mobile App Design",
        "Adobe Illustrator",
        "Adobe Photoshop",
      ],
      duration: "06/2024 - 06/2024",
      type: "Personal Project",
      accomplishments: [
        "Designed destination discovery and attraction detail screens",
        "Created trip planning screens for itineraries and local spots",
        "Built fully editable layouts using a free font for easy customization",
      ],
    },
    {
      title: "Fitness Mobile App UI Kit",
      description:
        "Designed a mobile fitness app UI kit that covers workout tracking, session logging, and social features.",
      technologies: [
        "Figma",
        "UI/UX Design",
        "Prototyping",
        "Mobile App Design",
        "Adobe Illustrator",
        "Adobe Photoshop",
      ],
      duration: "02/2025 - 02/2025",
      type: "Personal Project",
      accomplishments: [
        "Designed workout tracking screens for logging exercises and sessions",
        "Added social features to keep users engaged and motivated",
        "Delivered 5 screens with a component set and design style guide for consistent, editable layouts",
      ],
    },
  ];

  const certifications = [
    {
      name: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      date: "December 2026",
      skills: "API Prototyping, API Testing, API Documentation",
      credential: "PST-APL-2024",
    },
    {
      name: "Mastering Google Chrome DevTools Course",
      issuer: "Udemy",
      date: "March 2025",
      skills: "Google Chrome DevTools",
      credential: "UC-820c77ca-b6ae-4af2-b2fc-941835a5d5f9",
    },
    {
      name: "Quality Assurance Mastery - Manual Software Testing",
      issuer: "Udemy",
      date: "October 2024",
      skills: "Quality Assurance",
      credential: "UC-2bd88086-927c-4dd2-96d9-24bca7417b8e",
    },
    {
      name: "The Git & Github Bootcamp",
      issuer: "Udemy",
      date: "September 2024",
      skills: "Git, GitHub, Version Control, Software Development",
      credential: "UC-e4fa7844-76fc-4cc9-99d1-f595fa3e7c5d",
    },
    {
      name: "Agile Scrum + Scrum Master Certification Prep",
      issuer: "Udemy",
      date: "August 2024",
      skills:
        "Scrum, Agile Methodology, Scrum Master, Agile Project Management",
      credential: "UC-1059b623-f12b-4202-9d6e-b06828bea0dd",
    },
    {
      name: "GitLab CI: Pipelines, CI/CD and DevOps",
      issuer: "Udemy",
      date: "March 2024",
      skills:
        "DevOps, GitLab CI/CD, Continuous Integration, Continuous Deployment",
      credential: "UC-3e73ff93-80b3-4aaa-beb2-6288b2e6de16",
    },
    {
      name: "Learn JIRA with real-world examples (+Confluence bonus)",
      issuer: "Udemy",
      date: "January 2024",
      skills:
        "Confluence, JIRA, Software Development Life Cycle, Agile Methodology",
      credential: "ID UC-77fa1931-1ad6-4ced-b439-9c09f0eaadae",
    },
    {
      name: "Build Websites from Scratch with HTML & CSS",
      issuer: "Udemy",
      date: "November 2023",
      skills: "Website Building, HTML, CSS, Responsive Design, Software Design",
      credential: "UC-6f937e60-311f-4cc5-98c9-a0e3fa57851c",
    },
    {
      name: "Create a Website Using Wordpress : Free Hosting & Sub-domain",
      issuer: "Coursera",
      date: "September 2023",
      skills: "Website Building, HTML, CSS, Responsive Design, Wordpress",
      credential: "N/A",
    },
    {
      name: "Introduction to JavaScript",
      issuer: "Sololearn",
      date: "August 2023",
      skills: "JavaScript, Web Development, Programming",
      credential: "N/A",
    },
  ];

  const softSkills = [
    {
      skill: "Problem Solving",
      description:
        "Breaking down complex technical issues to find practical fixes",
    },
    {
      skill: "Communication",
      description:
        "Explaining ideas clearly to both technical and non-technical people",
    },
    {
      skill: "Team Collaboration",
      description:
        "Working smoothly with designers, developers, and stakeholders",
    },
    {
      skill: "Adaptability",
      description: "Picking up new tools and ways of working with ease",
    },
    {
      skill: "Time Management",
      description: "Delivering projects on schedule while keeping quality high",
    },
    {
      skill: "Critical Thinking",
      description:
        "Weighing options carefully before choosing the best approach",
    },
  ];

  const resumeHighlights = [
    {
      title: "Web Developer",
      description: "Builds responsive web apps using React, HTML, and CSS",
      icon: <Code className="h-8 w-8 text-brand-purple" />,
    },
    {
      title: "UI/UX Designer",
      description:
        "Designs user-centered interfaces, from wireframes to Figma prototypes",
      icon: <Brain className="h-8 w-8 text-brand-purple" />,
    },
    {
      title: "Quality Assurance Specialist",
      description:
        "Skilled in manual testing, test case design, and bug tracking in Agile teams",
      icon: <Cpu className="h-8 w-8 text-brand-purple" />,
    },
    {
      title: "IT Support Specialist",
      description:
        "Experienced in troubleshooting hardware, software, and network issues with clear communication",
      icon: <Database className="h-8 w-8 text-brand-purple" />,
    },
  ];

  const tabContent = {
    skills: (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {resumeHighlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-panel p-6 rounded-lg flex items-start backdrop-blur-md border border-white/10"
            >
              <div className="mr-4 bg-brand-purple/10 p-3 rounded-full">
                {highlight.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-white">
                  {highlight.title}
                </h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <SkillsSection />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="glass-panel p-6 rounded-lg backdrop-blur-md border border-white/10"
        >
          <h3 className="text-xl font-semibold mb-6 text-white">Soft Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {softSkills.map((item, index) => (
              <div key={index} className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-medium text-lg mb-1">{item.skill}</h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    ),
    education: (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {education.map((edu, index) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-panel p-6 rounded-lg"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div className="flex-1">
                <div className="flex items-start">
                  <div className="bg-brand-purple/10 p-2 rounded-full mr-4 hidden md:block">
                    <GraduationCap className="h-6 w-6 text-brand-purple" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{edu.degree}</h3>
                    <div className="text-lg mt-1">{edu.institution}</div>
                    <div className="text-muted-foreground mt-1">
                      {edu.field}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start md:items-end text-right">
                <div className="px-3 py-1 rounded-full text-sm bg-brand-purple/10 text-brand-purple">
                  {edu.gpa}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  {edu.duration}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {edu.location}
                </div>
              </div>
            </div>
            <div className="mt-4 pl-4 border-l-2 border-brand-purple/30">
              <h4 className="font-medium mb-2">Key Courses:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {edu.institution.includes("Presidency") ? (
                  <>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Artificial Intelligence & Machine Learning
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Data Structures & Algorithms
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Computer Vision Systems
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Web Development
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Database Management Systems
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Deep Learning
                    </li>
                  </>
                ) : (
                  <>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Web Development
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      UI/UX and Multimedia Design
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Quality Assurance & Testing
                    </li>
                    <li className="text-sm flex items-center">
                      <span className="h-1.5 w-1.5 bg-brand-purple rounded-full mr-2"></span>
                      Database Management Systems
                    </li>
                  </>
                )}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    ),
    experience: (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {experience.map((exp, index) => (
          <motion.div
            key={exp.position}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-panel p-6 rounded-lg"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div className="flex-1">
                <div className="flex items-start">
                  <div className="bg-brand-purple/10 p-2 rounded-full mr-4 hidden md:block">
                    <Briefcase className="h-6 w-6 text-brand-purple" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{exp.position}</h3>
                    <div className="text-lg mt-1">{exp.company}</div>
                  </div>
                </div>
              </div>
              <div className="text-sm text-muted-foreground md:text-right">
                {exp.duration}
              </div>
            </div>
            <p className="text-muted-foreground mb-4 pl-0 md:pl-12">
              {exp.description}
            </p>
            <div className="pl-0 md:pl-12">
              <h4 className="font-medium mb-2">Key Responsibilities:</h4>
              <ul className="space-y-2">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-brand-purple mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    ),
    projects: (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-panel p-6 rounded-lg"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs py-1 px-3 bg-brand-purple/10 text-brand-purple rounded-full">
                  {project.type}
                </span>
                <span className="text-xs text-muted-foreground">
                  {project.duration}
                </span>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">{project.description}</p>

            <div className="mb-4">
              <h4 className="font-medium mb-2">Key Accomplishments:</h4>
              <ul className="space-y-2">
                {project.accomplishments.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-brand-purple mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs py-1 px-3 bg-secondary rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    ),
    certifications: (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-panel p-6 rounded-lg"
          >
            <div className="flex items-start">
              <div className="bg-brand-purple/10 p-2 rounded-full mr-4 flex-shrink-0">
                <Award className="h-5 w-5 text-brand-purple" />
              </div>
              <div>
                <h3 className="font-semibold">{cert.name}</h3>
                <div className="text-sm text-muted-foreground mb-2">
                  {cert.issuer} • {cert.date}
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {cert.skills.split(", ").map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-1 bg-secondary inline-block rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {cert.credential && (
                  <div className="text-xs text-muted-foreground">
                    Credential ID: {cert.credential}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    ),
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 relative z-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block py-1 px-3 rounded-full text-xs font-medium bg-brand-purple/10 text-brand-purple mb-4 backdrop-blur-sm border border-brand-purple/20">
              Resume
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              <AnimatedText text="Professional Experience" once />
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground">
                I'm an aspiring developer specializing in web development, UI/UX
                design, and quality assurance. My goal is to leverage these
                technologies to create innovative solutions for real-world
                problems.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-12"
          >
            <PrintableResume />
          </motion.div>

          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-4">
              {[
                {
                  id: "skills",
                  icon: <Code className="h-5 w-5" />,
                  label: "Skills",
                },
                {
                  id: "education",
                  icon: <GraduationCap className="h-5 w-5" />,
                  label: "Education",
                },
                {
                  id: "experience",
                  icon: <Briefcase className="h-5 w-5" />,
                  label: "Experience",
                },
                {
                  id: "projects",
                  icon: <Code className="h-5 w-5" />,
                  label: "Projects",
                },
                {
                  id: "certifications",
                  icon: <Award className="h-5 w-5" />,
                  label: "Certifications",
                },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors backdrop-blur-sm border ${
                    activeTab === tab.id
                      ? "bg-brand-purple text-white border-brand-purple/50"
                      : "bg-secondary/20 text-muted-foreground hover:bg-secondary/40 border-white/10"
                  }`}
                >
                  {tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="min-h-[400px]">
            {tabContent[activeTab as keyof typeof tabContent]}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
