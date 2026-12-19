import { FiFolder } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import bn1 from "../assets/projects/Booknest_1.png";
import bn2 from "../assets/projects/Booknest_2.png";
import ma1 from "../assets/projects/meal_app.jpeg";
import ma2 from "../assets/projects/meal_app1.png";
import fl1 from "../assets/projects/FLS_1.jpeg";
import fl2 from "../assets/projects/FLS_2.jpeg";
import ch1 from "../assets/projects/connect_1.png";
import ch2 from "../assets/projects/connect_2.png";

const projectsList = [
  {
    title: "BookNest",
    description: "Explore books, save favorites and review what you’ve read.",
    techStack: "React Native, MongoDB",
    link: "https://github.com/Honey1918/BookNest",
    images: [bn1, bn2],
  },
  {
    title: "Meal App",
    description: "Browse dishes by category, discover recipes and plan meals.",
    techStack: "Flutter, Dart, Firebase",
    link: "https://github.com/Honey1918/second_app",
    images: [ma1, ma2],
  },
  {
    title: "Flight Reservation System",
    description: "Look up flight schedules and manage passenger reservations.",
    techStack: "C++, React",
    link: "https://github.com/Priyansh1920/Flight-Resevation-system",
    images: [fl1, fl2],
  },
  {
    title: "ConnectHub",
    description: "Start or join video meetings and keep track of contacts.",
    techStack: "Flutter, Dart, Firebase",
    link: "https://github.com/Honey1918/ConnectHub",
    images: [ch1, ch2],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="container block">
      <div className="heading">
        <h2><FiFolder />Projects</h2>
        <a href="https://github.com/Priyansh1920" className="more">GitHub <FaGithub /></a>
      </div>
      <div className="projects">
        {projectsList.map(({title, description, techStack, link, images}) => (
          <a href={link} key={title} className="project">
            <div className="screens">
              {images.map(image => <img loading="lazy" alt="" key={image} src={image} />)}
            </div>
            <div className="details">
              <h3>{title}<FaGithub /></h3>
              <p>{description}</p>
              <span>{techStack}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
