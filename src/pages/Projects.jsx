import React from "react";
import "./Projects.css";

function Projects() {
    return (
        <div className="projects">
            <h1>Projects</h1>
            <div className="project-cards">
                <div>
                    <h3>GTUStudentHub Platform</h3>
                    <p>GTUStudentHub is a platform that provides access to study materials like a study notes, syllabus, Viva Preparation, Question Papers with Solutions.</p>
                     <p>Live Link : <a href="https://gtustudenthub.vercel.app/" target="_blank">Click here to see live project</a></p>
                     <p>Repository Link : <a href="https://github.com/pankajbaria712/student-platform" target="_blank" >Click here to view repository</a></p>
                </div>
                <div>
                    <h3>Skill Tracker and Personalized Roadmap Generator</h3>
                    <p>A web application that helps users track their skills and generate personalized learning roadmaps based on their goals and interests.</p>
                    <p>Live Link : <a href="https://skill-tracker-and-personalized-road.vercel.app/" target="_blank">Click here to see live project</a></p>
                    <p>Repository Link : <a href="https://github.com/pankajbaria712/Skill-Tracker-and-Personalized-Roadmap-Generator" target="_blank">Click here to view repository</a></p>
                </div>
                <div>
                    <h3>Learn and Practice Typing Platform</h3>
                    <p>A web application for learning and practicing typing skills with real-time feedback and progress tracking.</p>
                    <p>Live Link : <a href="https://learn-and-practice-typing-platform-seven.vercel.app/" target="_blank">Click here to see live project</a></p>
                    <p>Repository Link : <a href="https://github.com/pankajbaria712/Learn-and-Practice-Typing-Platform" target="_blank">Click here to view repository</a></p>
                </div>
            </div>
        </div>
    )
}

export default Projects;