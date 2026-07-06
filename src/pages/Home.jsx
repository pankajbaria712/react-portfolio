import "./Home.css";
// import profileImg from "../assets/profile.png";

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h3>Hello 👋</h3>
        <h1>I'm <span>Pankaj Bariya</span></h1>
        <h2>React Front-End Developer</h2>

        <p>I am a Computer Engineering student passionate about building responsive and modern websites using React.js, HTML, CSS and JavaScript.</p>

        <div className="buttons">
          <button className="btn">Hire Me</button>
          <button className="btn-outline">Download CV</button>
        </div>
      </div>

      <div className="home-image">
        <img src="public/profile.png" alt="Profile"/>

      </div>

    </div>
  );
}

export default Home;