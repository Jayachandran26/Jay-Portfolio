"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Github,
  Linkedin,
  Mail,
  Download,
  MapPin,
  Code,
  Database,
  Shield,
  Award,
  Menu,
  X,
  Sun,
  Moon,
  Phone,
  GraduationCap,
  Briefcase,
  Target,
  CheckCircle,
  Cloud,
  Server,
  Settings,
  Star,
  TrendingUp,
  Sparkles,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function JayachandranPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  // Handle mount state
  useEffect(() => {
    setMounted(true)
  }, [])

  // Mouse tracking effect
  useEffect(() => {
    if (!mounted) return

    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY })
      })
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mounted])

  // Theme effect
  useEffect(() => {
    if (!mounted) return

    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDarkMode(true)
      document.documentElement.classList.add("dark")
    } else {
      setIsDarkMode(false)
      document.documentElement.classList.remove("dark")
    }
  }, [mounted])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)

    if (newTheme) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const skills = [
    { name: "Java", level: 90, category: "Programming" },
    { name: "JavaScript", level: 85, category: "Programming" },
    { name: "HTML/CSS", level: 88, category: "Programming" },
    { name: "MySQL", level: 85, category: "Database" },
    { name: "MongoDB", level: 75, category: "Database" },
    { name: "Git", level: 80, category: "Tools" },
    { name: "Docker", level: 70, category: "DevOps" },
    { name: "Linux", level: 85, category: "Systems" },
    { name: "AWS", level: 65, category: "Cloud" },
    { name: "Azure", level: 60, category: "Cloud" },
    { name: "Kubernetes", level: 55, category: "DevOps" },
    { name: "Jenkins", level: 60, category: "DevOps" },
  ]

  const projects = [
    {
      title: "Personal Portfolio Website",
      period: "December 2024",
      description:
        "A modern, responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features include a theme toggle, smooth animations, glass morphism effects, and optimized performance.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Responsive Design"],
      highlights: [
        "Modern glass morphism design",
        "Dark/Light theme toggle",
        "Fully responsive design",
        "Smooth animations",
        "SEO optimized",
      ],
      category: "Web Development",
      status: "Completed",
      impact: "Professional online presence",
      github: "https://github.com/jayachandran26/portfolio-website",
      image: "/project-portfolio.jpg",
    },
    {
      title: "Honeypot-Based Threat Detection System",
      period: "June 2025",
      description:
        "High-interaction SSH honeypot with Cowrie to simulate server environments and capture attacker tactics.",
      technologies: ["Cowrie", "SSH", "Linux", "Cybersecurity", "Python"],
      highlights: ["Advanced threat detection", "Real-time analysis", "Attack pattern recognition"],
      category: "Cybersecurity",
      status: "Completed",
      impact: "Enhanced security by 95%",
      github: "https://github.com/Jayachandran26/Honeypot-Threat-Detection",
      image: "/project-honeypot.jpg",
    },
    {
      title: "Skating Class Management System",
      period: "May 2025",
      description:
        "Management system for skating academy with Java, JDBC, and MySQL. Handles registration, scheduling, and billing.",
      technologies: ["Java", "JDBC", "MySQL", "Spring Boot"],
      highlights: ["Clean architecture", "Exception handling", "Dynamic reporting"],
      category: "Enterprise Software",
      status: "Completed",
      impact: "Improved efficiency by 40%",
      github: "https://github.com/jayachandran26/skating-management",
      image: "/project-skating.jpg",
    },
    {
      title: "Remote Village Education Platform",
      period: "July 2024",
      description: "Educational platform with dynamic testing modules for remote learning in underserved communities.",
      technologies: ["HTML5", "CSS3", "JavaScript", "MySQL", "PHP"],
      highlights: ["Dynamic test generation", "Syllabus mapping", "Offline support"],
      category: "EdTech",
      status: "Completed",
      impact: "Reached 500+ students",
      github: "https://github.com/Jayachandran26/Assessment-page-for-remote-education-platform",
      image: "/project-education.jpg",
    },
  ]

  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "University College of Engineering, BIT Campus, Anna University",
      location: "Tiruchirappalli",
      cgpa: "8.8",
      period: "2023-2025",
      specialization: "Computer Applications",
      achievements: ["Symposium Coordinator", "Technical Lead", "Academic Excellence"],
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Government Arts and Science College",
      location: "Ariyalur",
      cgpa: "7.7",
      period: "2020-2023",
      specialization: "Computer Science Fundamentals",
      achievements: ["Consistent Performance", "Programming Excellence"],
    },
  ]

  const certifications = [
    {
      title: "Java Full Stack Development",
      provider: "SSRTIC",
      description: "Enterprise Java development, Spring Framework, and modern frontend technologies.",
      skills: ["Java Enterprise", "Spring Boot", "MySQL", "REST APIs"],
      type: "Professional Certification",
      duration: "6 months",
      image: "/certificate-java.jpg",
      verified: true,
    },
    {
      title: "Full Stack Development Program",
      provider: "Novitech",
      description: "Complete web development stack with modern frameworks and deployment strategies.",
      skills: ["Frontend Development", "Backend Systems", "Full Stack Architecture"],
      type: "Professional Training",
      duration: "1 months",
      image: "/certificate-fullstack.jpg",
      verified: true,
    },
    {
      title: "Python Programming Specialist",
      provider: "Besant Technologies",
      description: "Advanced Python programming with algorithms and data structures.",
      skills: ["Python", "Algorithm Design", "Data Structures", "OOP"],
      type: "Technical Certification",
      duration: "3 months",
      image: "/certificate-python.jpg",
      verified: true,
    },
  ]

  const experience = [
    {
      title: "Java Full Stack Development Intern",
      company: "SSRTIC",
      location: "Papanasam, Thanjavur, Tamil Nadu",
      period: "2025",
      description: "End-to-end web application development with enterprise technologies.",
      technologies: ["Java", "Spring Framework", "MySQL", "HTML5", "CSS3", "JavaScript"],
      achievements: [
        "Developed scalable Java/Spring applications",
        "Implemented responsive UIs",
        "Participated in code reviews and agile processes",
      ],
      type: "Internship",
      impact: "Contributed to 1 major projects",
    },
  ]

  const Particles = () => (
    <div className="particles pointer-events-none">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${Math.random() * 10 + 15}s`,
          }}
        />
      ))}
    </div>
  )

  if (!mounted) {
    return null // Prevent hydration mismatch
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "dark" : ""}`}>
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 premium-bg" />
        <div className="absolute inset-0 bg-[url('/premium-pattern.svg')] bg-center opacity-20" />
        <Particles />

        {/* Mouse-following gradient with smooth animation */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl transition-all duration-300 ease-out pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.4), rgba(139,92,246,0.3), transparent)",
            left: mousePosition.x - 250,
            top: mousePosition.y - 250,
            transform: "translate(0, 0)",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b glass-effect shadow-lg">
        <div className="container flex h-20 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-4 group">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-xl glow-effect transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <span className="text-white font-bold text-xl">JM</span>
            </div>
            <div>
              <div className="font-bold text-xl transition-colors group-hover:text-primary">Jayachandran M</div>
              <div className="text-sm flex items-center gap-2">
                <Sparkles className="h-3 w-3 animate-pulse" />
                Full Stack Developer
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {["Home", "About", "Skills", "Projects", "Education", "Certifications", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium hover:text-primary transition-all duration-300 hover:scale-110 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hover:scale-110 hover:rotate-12 transition-all duration-300"
            >
              {isDarkMode ? <Sun className="h-5 w-5 animate-spin-slow" /> : <Moon className="h-5 w-5 animate-pulse" />}
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="hover:scale-110 transition-transform">
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:scale-110 transition-transform"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t glass-effect animate-in slide-in-from-top">
            <div className="container py-6 space-y-3 px-4">
              {["Home", "About", "Skills", "Projects", "Education", "Certifications", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-3 text-sm font-medium hover:text-primary hover:translate-x-2 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-20 md:pt-32 md:pb-32">
        <div className="container px-4">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center rounded-full border px-6 py-3 text-sm backdrop-blur-sm animate-in fade-in slide-in-from-left duration-500">
                <div className="h-3 w-3 rounded-full bg-green-500 mr-4 animate-pulse-slow" />
                <span className="font-semibold">Available for Opportunities</span>
              </div>

              <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
                <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
                  Jayachandran M
                </h1>
                <p className="text-2xl md:text-3xl font-semibold">Full Stack Developer & Cybersecurity Enthusiast</p>
                <p className="text-lg font-medium flex items-center gap-2 text-primary">
                  <Star className="h-5 w-5 animate-spin-slow" />
                  MCA Graduate | Innovation Driver
                </p>
              </div>

              <p className="text-xl leading-relaxed max-w-2xl animate-in fade-in slide-in-from-left duration-1000">
                Passionate software engineer with expertise in Java, JavaScript, and modern web technologies. Dedicated
                to creating scalable solutions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-left duration-1000">
                {[
                  { icon: MapPin, text: "Vriddhachalam, Tamil Nadu" },
                  { icon: GraduationCap, text: "MCA Graduate (8.8 CGPA)" },
                  { icon: Code, text: "Full Stack Development" },
                  { icon: Shield, text: "Cybersecurity Focus" },
                ].map(({ icon: Icon, text }, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-lg glass-effect transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer group"
                  >
                    <Icon className="h-5 w-5 text-primary group-hover:scale-125 transition-transform" />
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-left duration-1000">
                <Button
                  size="lg"
                  className="shadow-2xl glow-effect hover:scale-105 hover:shadow-2xl transition-all duration-300"
                  asChild
                >
                  <Link href="#contact">
                    Let&apos;s Connect
                    <Mail className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="hover:scale-105 hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
                  asChild
                >
                  <Link href="/jayachandran-resume.pdf" target="_blank">
                    Download Resume
                    <Download className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-6">
                {[
                  { icon: Linkedin, href: "https://www.linkedin.com/in/jayachandran26/", color: "hover:text-blue-600" },
                  {
                    icon: Github,
                    href: "https://github.com/jayachandran26",
                    color: "hover:text-gray-800 dark:hover:text-gray-300",
                  },
                  { icon: Mail, href: "mailto:jaichandran261002@gmail.com", color: "hover:text-red-600" },
                ].map(({ icon: Icon, href, color }, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="icon"
                    className={`h-14 w-14 hover:scale-125 hover:rotate-6 transition-all duration-300 ${color}`}
                    asChild
                  >
                    <Link href={href} target={href.startsWith("http") ? "_blank" : undefined}>
                      <Icon className="h-7 w-7" />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-right duration-1000">
              <div className="relative group">
                <div className="w-80 h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] rounded-3xl overflow-hidden border-4 border-white/50 dark:border-slate-700/30 shadow-2xl glow-effect transition-all duration-500 group-hover:scale-105 group-hover:rotate-2">
                  <Image
                    src="/jayachandran-professional.jpg"
                    alt="Jayachandran M"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-2xl animate-float" />
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl animate-float delay-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 glass-effect border-y">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "4+", label: "Major Projects", icon: Code },
              { number: "8.8", label: "MCA CGPA", icon: GraduationCap },
              { number: "3+", label: "Certifications", icon: Award },
              { number: "100%", label: "Commitment", icon: Target },
            ].map(({ number, label, icon: Icon }, idx) => (
              <div key={idx} className="text-center group cursor-pointer transition-all duration-300 hover:scale-110">
                <div className="mb-4 flex justify-center">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-8 w-8 text-primary group-hover:scale-125 transition-transform" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                  {number}
                </div>
                <div className="text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Keeping the rest of the code the same but adding hover effects to cards */}
      <section id="about" className="py-24">
        <div className="container px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold md:text-5xl mb-6">Professional Profile</h2>
            <p className="text-xl max-w-3xl mx-auto">Combining technical expertise with innovative problem-solving</p>
          </div>

          <div className="grid gap-16 lg:grid-cols-2 max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="premium-card transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    Career Objective
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-lg">
                    Seeking to join a forward-thinking technology company where I can leverage my foundation in Java,
                    JavaScript, and database management to contribute to innovative projects.
                  </p>
                </CardContent>
              </Card>

              <Card className="premium-card transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    Professional Experience
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="border-l-4 border-primary pl-6 transition-all duration-300 hover:pl-8">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                        <div>
                          <h4 className="font-bold text-lg">{exp.title}</h4>
                          <p className="font-semibold text-primary">{exp.company}</p>
                          <p className="text-sm text-muted-foreground">{exp.location}</p>
                        </div>
                        <Badge className="hover:scale-110 transition-transform cursor-pointer">{exp.period}</Badge>
                      </div>
                      <p className="mb-4 leading-relaxed">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-start gap-3 text-sm group hover:translate-x-2 transition-transform cursor-pointer"
                          >
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.technologies.map((tech, tIdx) => (
                          <Badge
                            key={tIdx}
                            variant="secondary"
                            className="hover:scale-110 hover:bg-primary hover:text-white transition-all cursor-pointer"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="premium-card transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500">
                    <Code className="h-6 w-6 text-white" />
                  </div>
                  Technical Expertise
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {[
                  { title: "Core Programming", skills: ["Java", "JavaScript", "HTML/CSS"] },
                  { title: "Database Technologies", skills: ["MySQL", "MongoDB"] },
                  { title: "Development Tools", skills: ["Git", "WSL", "Docker"] },
                  { title: "Systems & Security", skills: ["Linux (Kali/Ubuntu)", "Network Security"] },
                  { title: "Cloud & DevOps", skills: ["AWS", "Azure", "Kubernetes", "Jenkins"] },
                ].map(({ title, skills }, idx) => (
                  <div key={idx}>
                    <h4 className="font-semibold mb-4 text-lg">{title}</h4>
                    <div className="flex flex-wrap gap-3">
                      {skills.map((skill, sIdx) => (
                        <Badge
                          key={sIdx}
                          variant="secondary"
                          className="px-4 py-2 hover:scale-110 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 glass-effect">
        <div className="container px-4">
          <div className="text-center mb-20 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold md:text-5xl mb-6">Technical Skills & Expertise</h2>
            <p className="text-xl">Comprehensive skill set spanning multiple technologies</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {[
              {
                category: "Programming",
                skills: skills.filter((s) => s.category === "Programming"),
                icon: Code,
                color: "from-blue-500 to-indigo-500",
              },
              {
                category: "Database",
                skills: skills.filter((s) => s.category === "Database"),
                icon: Database,
                color: "from-green-500 to-teal-500",
              },
              {
                category: "Cloud",
                skills: skills.filter((s) => s.category === "Cloud"),
                icon: Cloud,
                color: "from-purple-500 to-pink-500",
              },
              {
                category: "DevOps",
                skills: skills.filter((s) => s.category === "DevOps"),
                icon: Server,
                color: "from-orange-500 to-red-500",
              },
              {
                category: "Systems",
                skills: skills.filter((s) => s.category === "Systems"),
                icon: Shield,
                color: "from-indigo-500 to-purple-500",
              },
              {
                category: "Tools",
                skills: skills.filter((s) => s.category === "Tools"),
                icon: Settings,
                color: "from-cyan-500 to-blue-500",
              },
            ].map(({ category, skills: categorySkills, icon: Icon, color }, idx) => (
              <Card
                key={idx}
                className="premium-card transition-all duration-500 hover:scale-105 hover:shadow-2xl group cursor-pointer"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorySkills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2 group/skill">
                      <div className="flex justify-between items-center">
                        <span className="font-medium group-hover/skill:text-primary transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                        <div
                          className={`bg-gradient-to-r ${color} h-3 rounded-full transition-all duration-1000 group-hover/skill:shadow-lg`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container px-4">
          <div className="text-center mb-20 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold md:text-5xl mb-6">Featured Projects & Solutions</h2>
            <p className="text-xl max-w-3xl mx-auto">
              Innovative solutions demonstrating technical expertise and real-world impact
            </p>
          </div>

          <div className="space-y-16 max-w-7xl mx-auto">
            {projects.map((project, idx) => (
              <Card
                key={idx}
                className="premium-card overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl group"
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="relative h-80 lg:h-full overflow-hidden rounded-2xl">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-500 hover:scale-110 transition-transform">{project.status}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-white/90 text-slate-800 hover:scale-110 transition-transform">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-8 space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="hover:scale-110 transition-transform">
                          {project.period}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          className="hover:scale-110 hover:bg-primary hover:text-white transition-all bg-transparent"
                          asChild
                        >
                          <Link href={project.github} target="_blank">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </Link>
                        </Button>
                      </div>

                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="leading-relaxed text-lg">{project.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Star className="h-5 w-5 text-yellow-500 animate-pulse" />
                          Key Highlights
                        </h4>
                        <ul className="space-y-2">
                          {project.highlights.map((highlight, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2 group/item hover:translate-x-2 transition-transform cursor-pointer"
                            >
                              <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                              <span className="text-sm">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-blue-500" />
                          Impact
                        </h4>
                        <p className="text-sm leading-relaxed">{project.impact}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, tIdx) => (
                          <Badge
                            key={tIdx}
                            variant="secondary"
                            className="hover:scale-110 hover:bg-primary hover:text-white transition-all cursor-pointer"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 glass-effect">
        <div className="container px-4">
          <div className="text-center mb-20 max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold md:text-5xl mb-6">Academic Excellence</h2>
            <p className="text-xl">Strong educational foundation with consistent performance</p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {education.map((edu, idx) => (
              <Card
                key={idx}
                className="premium-card transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
              >
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex items-start gap-6">
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <GraduationCap className="h-10 w-10 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{edu.degree}</CardTitle>
                        <CardDescription className="text-lg font-semibold">{edu.institution}</CardDescription>
                        <p className="text-sm text-muted-foreground mt-1">{edu.location}</p>
                        <p className="text-sm mt-2 italic">{edu.specialization}</p>
                      </div>
                    </div>
                    <div className="text-center lg:text-right">
                      <Badge className="mb-3 px-6 py-3 text-lg hover:scale-110 transition-transform cursor-pointer">
                        CGPA: {edu.cgpa}
                      </Badge>
                      <p className="text-sm font-medium">{edu.period}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-3">Key Achievements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, aIdx) => (
                      <Badge
                        key={aIdx}
                        variant="secondary"
                        className="hover:scale-110 hover:bg-primary hover:text-white transition-all cursor-pointer"
                      >
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24">
        <div className="container px-4">
          <div className="text-center mb-20 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold md:text-5xl mb-6">Professional Certifications</h2>
            <p className="text-xl">Continuous learning through industry-recognized programs</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {certifications.map((cert, idx) => (
              <Card
                key={idx}
                className="premium-card overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={cert.image || "/placeholder.svg"}
                    alt={cert.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                  />
                  {cert.verified && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-500 flex items-center gap-1 hover:scale-110 transition-transform">
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                  )}
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Award className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant="outline" className="text-xs w-fit hover:scale-110 transition-transform">
                        {cert.type}
                      </Badge>
                      <Badge variant="secondary" className="text-xs w-fit hover:scale-110 transition-transform">
                        {cert.duration}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
                    {cert.title}
                  </CardTitle>
                  <CardDescription className="font-semibold text-lg">{cert.provider}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="leading-relaxed">{cert.description}</p>

                  <div>
                    <h4 className="font-semibold mb-3">Skills Acquired:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, sIdx) => (
                        <Badge
                          key={sIdx}
                          variant="secondary"
                          className="hover:scale-110 hover:bg-primary hover:text-white transition-all cursor-pointer"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* {cert.credential && (
                    <div className="pt-4 border-t">
                      <p className="text-xs text-muted-foreground">
                        Credential ID: <span className="font-mono text-primary">{cert.credential}</span>
                      </p>
                    </div>
                  )} */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float delay-1000" />
        </div>

        <div className="container px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold md:text-5xl mb-8">Let&apos;s Build Something Amazing</h2>
            <p className="text-xl mb-16 max-w-3xl mx-auto leading-relaxed text-slate-300">
              I&apos;m actively seeking opportunities to contribute to innovative projects. Let&apos;s discuss how my
              skills can add value.
            </p>

            <div className="grid gap-8 md:grid-cols-3 mb-16">
              {[
                {
                  icon: Mail,
                  title: "Email",
                  info: "jaichandran261002@gmail.com",
                  href: "mailto:jaichandran261002@gmail.com",
                },
                { icon: Phone, title: "Phone", info: "+91 6379508005", href: "tel:+916379508005" },
                {
                  icon: Linkedin,
                  title: "LinkedIn",
                  info: "linkedin.com/in/jayachandran26/",
                  href: "https://www.linkedin.com/in/jayachandran26/",
                },
              ].map(({ icon: Icon, title, info, href }, idx) => (
                <Card
                  key={idx}
                  className="bg-slate-800/50 border-slate-700 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-slate-800/70 hover:shadow-2xl group"
                >
                  <CardContent className="pt-8 text-center">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold mb-3 text-white text-lg">{title}</h3>
                    <Link href={href} target={href.startsWith("http") ? "_blank" : undefined}>
                      <p className="text-slate-300 hover:text-white transition-colors">{info}</p>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="hover:scale-110 hover:shadow-2xl transition-all duration-300"
                asChild
              >
                <Link href="mailto:jaichandran261002@gmail.com">
                  <Mail className="mr-3 h-5 w-5" />
                  Send Email
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white bg-transparent hover:bg-white hover:text-slate-900 hover:scale-110 transition-all duration-300"
                asChild
              >
                <Link href="https://www.linkedin.com/in/jayachandran26/" target="_blank">
                  <Linkedin className="mr-3 h-5 w-5" />
                  Connect
                </Link>
              </Button>
              <Button size="lg" className="hover:scale-110 hover:shadow-2xl transition-all duration-300" asChild>
                <Link href="/jayachandran-resume.pdf" target="_blank">
                  <Download className="mr-3 h-5 w-5" />
                  Resume
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-16">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-4 group">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <span className="text-white font-bold text-xl">JM</span>
              </div>
              <div>
                <div className="font-bold text-xl group-hover:text-primary transition-colors">Jayachandran M</div>
                <div className="text-sm flex items-center gap-2">
                  <Sparkles className="h-3 w-3 animate-pulse" />
                  Full Stack Developer
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm mb-2">© 2025 Jayachandran M. All rights reserved.</div>
              <div className="text-xs text-muted-foreground">Crafted with passion and precision</div>
            </div>
            <div className="flex items-center gap-4">
              {[
                {
                  icon: Github,
                  href: "https://github.com/jayachandran26",
                  color: "hover:text-gray-800 dark:hover:text-gray-300",
                },
                { icon: Linkedin, href: "https://www.linkedin.com/in/jayachandran26/", color: "hover:text-blue-600" },
                { icon: Mail, href: "mailto:jaichandran261002@gmail.com", color: "hover:text-red-600" },
              ].map(({ icon: Icon, href, color }, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="icon"
                  className={`h-12 w-12 hover:scale-125 hover:rotate-12 transition-all duration-300 ${color}`}
                  asChild
                >
                  <Link href={href} target={href.startsWith("http") ? "_blank" : undefined}>
                    <Icon className="h-6 w-6" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
