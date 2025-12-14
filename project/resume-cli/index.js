#!/usr/bin/env node

import chalk from "chalk";
import figlet from "figlet";
import boxen from "boxen";
import gradient from "gradient-string";

console.clear();

/* ===== NAME HEADER ===== */
console.log(
  gradient.atlas(
    figlet.textSync("Abhishek Kumar Jena", {
      horizontalLayout: "full",
    })
  )
);

/* ===== RESUME CONTENT ===== */
const resume = `
${chalk.bold("Java Backend Developer | Spring Boot | Microservices")}

📍 Hyderabad, Telangana, India
📧 ${chalk.cyan("abhishekjena222@gmail.com")}
📞 ${chalk.cyan("9177520882")}
🔗 ${chalk.cyan("linkedin.com/in/abhishekjena222")}
💻 ${chalk.cyan("github.com/abhishekjena222")}

${chalk.bold("PROFILE")}
Results-driven Java Backend Developer with hands-on experience in
Spring Boot, Hibernate, Microservices, RESTful APIs, and SQL databases.
Skilled in building scalable, secure, and high-performance backend systems.
Experienced with Kafka-based event processing and CI/CD automation.

${chalk.bold("TECHNICAL SKILLS")}
• Java (Core, Multithreading, Collections, Exception Handling)
• Spring Boot, Spring MVC, Spring Security, Hibernate, JPA
• RESTful & SOAP APIs (JSON / XML)
• MySQL, PostgreSQL, Oracle
• Kafka, Redis, Memcached
• Docker, Maven, Git, GitLab, Jenkins, Nginx
• Linux, Shell / UNIX Scripting
• HTML, CSS, JavaScript (Basic)

${chalk.bold("PROFESSIONAL EXPERIENCE")}
${chalk.bold("Software Developer – Ubona Technologies")} (Dec 2023 – Present)
• Implemented authentication, authorization & 2FA in Spring Boot
• Built and maintained RESTful & SOAP APIs
• Integrated Apache Kafka for real-time payment event processing
• Improved API response time by 80% using Redis & Memcached
• Automated CI/CD pipelines using Docker & shell scripts
• Optimized complex MySQL queries for better performance
• Worked in Agile environment delivering scalable backend services

${chalk.bold("Software Engineer Trainee – Mount Blue Technologies")} (Jul 2022 – Dec 2023)
• Trained in Java, Spring Framework & web technologies
• Built Blog Management System with Admin & User roles
• Implemented Spring Boot MVC architecture & best practices
• Successfully completed training and offered SDE role

${chalk.bold("PROJECTS")}
• Blog Management System (Spring Boot, MVC, Role-based access)
• Event-driven payment processing using Kafka
• Scalable backend APIs with caching & performance optimization

${chalk.bold("EDUCATION")}
• B.Tech – Computer Science & Engineering
  Osmania University (2018 – 2022)

• Intermediate (MPC) – Narayana Junior College
• Secondary (CBSE) – Kendriya Vidyalaya C.R.P.F.
`;

/* ===== BOXED OUTPUT ===== */
console.log(
  boxen(resume, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
  })
);

/* ===== FOOTER ===== */
console.log(
  chalk.gray("\nRun this resume anytime using → npx @abhishek-kumar-jena/resume\n")
);
