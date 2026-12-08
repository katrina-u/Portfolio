import { useEffect } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { AnimatedText } from "@/components/AnimatedText";
import { BookOpen } from "lucide-react";
import EducationCard from "@/components/EducationCard";
import CertificationCard from "@/components/CertificationCard";

const Academics = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const education = [
    {
      id: 1,
      institution: "Pangasinan State University",
      degree: "Bachelor of Science in Information Technology",
      field: "Web and Mobile Technologies",
      duration: "2019 - 2023",
      location: "Urdaneta City, Pangasinan, Philippines",
      cgpa: "3.17 / 4.00",
      details: [
        "Specialized in Web and Mobile Technologies, focusing on front-end development and UI/UX design",
        "Led a team of 5 as Team Leader and front-end developer for the capstone Project Management System",
        "Completed an IT internship at the Bureau of Internal Revenue (Mar - Jul 2023)",
      ],
    },
    {
      id: 2,
      institution: "PHINMA-UPANG COLLEGE URDANETA",
      degree: "TVL Strand",
      field: "ICT",
      duration: "2017 - 2019",
      location: "Urdaneta City, Pangasinan, Philippines",
      cgpa: "95/100",
      details: [
        "Completed the TVL Strand with a specialization in Information and Communications Technology (ICT)",
        "Built early foundations in computer programming, computer systems, and web design",
        "Developed hands-on technical skills that led to pursuing a degree in Information Technology",
      ],
    },
    {
      id: 2,
      institution: "Our Lady of Manaoag Innovative School",
      degree: "",
      field: "",
      duration: "2006 - 2016",
      location: "Manaoag, Pangasinan, Philippines",
      cgpa: "",
      details: [],
    },
  ];

  const certifications = [
    {
      id: 1,
      name: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      date: "December 2026",
      description:
        "Covers API prototyping, testing, and documentation using Postman.",
    },
    {
      id: 2,
      name: "Mastering Google Chrome DevTools Course",
      issuer: "Udemy",
      date: "March 2025",
      description:
        "Hands-on training in using Chrome DevTools to inspect, debug, and optimize web pages.",
    },
    {
      id: 3,
      name: "Quality Assurance Mastery - Manual Software Testing",
      issuer: "Udemy",
      date: "October 2024",
      description:
        "Covers manual testing fundamentals, including test case design and bug reporting.",
    },
    {
      id: 4,
      name: "The Git & Github Bootcamp",
      issuer: "Udemy",
      date: "September 2024",
      description:
        "Comprehensive course on version control with Git and GitHub for collaborative software development.",
    },
    {
      id: 5,
      name: "Agile Scrum + Scrum Master Certification Prep",
      issuer: "Udemy",
      date: "August 2024",
      description:
        "Covers Agile and Scrum principles, roles, and ceremonies, with preparation for Scrum Master certification.",
    },
    {
      id: 6,
      name: "GitLab CI: Pipelines, CI/CD and DevOps",
      issuer: "Udemy",
      date: "March 2024",
      description:
        "Teaches how to build GitLab CI/CD pipelines for continuous integration and deployment.",
    },
    {
      id: 7,
      name: "Learn JIRA with real-world examples (+Confluence bonus)",
      issuer: "Udemy",
      date: "January 2024",
      description:
        "Practical training in JIRA and Confluence for managing tasks and documentation in Agile teams.",
    },
    {
      id: 8,
      name: "Build Websites from Scratch with HTML & CSS",
      issuer: "Udemy",
      date: "November 2023",
      description:
        "Covers building responsive websites from the ground up using HTML and CSS.",
    },
    {
      id: 9,
      name: "Create a Website Using Wordpress : Free Hosting & Sub-domain",
      issuer: "Coursera",
      date: "September 2023",
      description:
        "Guided project on building and launching a WordPress website with free hosting and a sub-domain.",
    },
    {
      id: 10,
      name: "Introduction to JavaScript",
      issuer: "Sololearn",
      date: "August 2023",
      description:
        "Introductory course on JavaScript fundamentals for web development.",
    },
  ];

  const courseHighlights = [
    "Web Systems and Technologies",
    "Mobile Application Development",
    "Front-End Web Development",
    "Database Management Systems",
    "Software Engineering",
    "Human-Computer Interaction",
    "UI/UX Design",
    "Software Testing and Quality Assurance",
    "Systems Analysis and Design",
    "Project Management",
    "Information Assurance and Security",
    "ITSMD",
  ];

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block py-1 px-3 rounded-full text-xs font-medium bg-teal-500/10 text-teal-400 mb-4">
              Academics
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <AnimatedText text="Educational Background" once />
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground">
                My academic journey, courses, and educational achievements that
                have shaped my technical expertise.
              </p>
            </div>
          </motion.div>

          {/* Education Cards */}
          <div className="mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold mb-12 text-center"
            >
              Education
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {education.map((edu, index) => (
                <EducationCard
                  key={edu.id}
                  institution={edu.institution}
                  degree={edu.degree}
                  field={edu.field}
                  duration={edu.duration}
                  location={edu.location}
                  cgpa={edu.cgpa}
                  details={edu.details}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Key Courses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            whileHover={{
              boxShadow: "0 20px 25px -5px rgba(155, 135, 245, 0.1)",
            }}
            className="mb-24"
          >
            <h2 className="text-3xl font-bold mb-12 text-center">
              Key Courses
            </h2>

            <div className="glass-panel p-10 rounded-lg">
              <div className="flex items-center justify-center mb-8">
                <div className="bg-teal-500/10 p-4 rounded-full">
                  <BookOpen className="h-8 w-8 text-teal-400" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courseHighlights.map((course, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(155, 135, 245, 0.2)",
                      color: "#9b87f5",
                    }}
                    className="flex items-center p-4 bg-secondary/50 rounded-lg"
                  >
                    <div className="h-2 w-2 rounded-full bg-teal-400 mr-3" />
                    <span>{course}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h2 className="text-3xl font-bold mb-12 text-center">
              Certifications
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <CertificationCard
                  key={cert.id}
                  name={cert.name}
                  issuer={cert.issuer}
                  date={cert.date}
                  description={cert.description}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Academics;
