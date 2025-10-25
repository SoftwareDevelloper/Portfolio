/* eslint-disable jsx-a11y/anchor-has-content */
import { BriefcaseBusiness, Github, Linkedin, Mail } from 'lucide-react';
import Slider from "react-slick"; // ADD THIS with other imports at the top
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import me from '../assest/me.png';
import Item from '../Component/Item/Item.jsx';
import Items from '../Component/Item/Items.jsx';
import Projects from '../Component/Projects.js';
import Skills from '../Component/Skills.js';
import './CSS/home.css';

const PrevArrow = ({ className, style, onClick }) => {
  return (
    <div
      className={className}
      style={{
        ...style,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#1791c8',
        color: '#fff',
        borderRadius: '50%',
        width: '35px',
        height: '35px',
        zIndex: 2,
        left: '-2%',
        fontSize: '18px'
      }}
      onClick={onClick}
    >
    </div>
  );
};

// Custom Next Arrow
const NextArrow = ({ className, style, onClick }) => {
  return (
    <div
      className={className}
      style={{
        ...style,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#1791c8',
        color: '#fff',
        borderRadius: '50%',
        width: '35px',
        height: '35px',
        zIndex: 2,
        right: '2%',
        fontSize: '18px'
      }}
      onClick={onClick}
    >
    </div>
  );
};
const Home = () => {
  const settings = {
  dots: false,
  infinite: true,
  speed: 600,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 }
    }
  ]
};

  const settingsProjects = {
  dots: false,
  infinite: true,
  speed: 600,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 }
    }
  ]
};
  return (
    <>
        <div id='home' className="banner">
          <div className="rightBanner">
            <img src={me} alt="Nesrin" className="banner-img" />
          </div>
          <div className="leftBanner">
            <p className="greeting">Hello,</p>
            <h1 className="intro">
              I'm <span className="highlight">Nesrin Jebali</span>
            </h1>
            <h2 className="role">Full Stack Developer</h2>
            <p className="description">
              I'm a skilled and passionate full-stack developer specializing in building responsive and high-performance web applications using MERN, MEAN, and Spring Boot.
            </p>
            <button className='hire_btn' style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"5px"}}> <BriefcaseBusiness style={{width:"18px"}}/> Hire me</button>
          </div>

        </div>
        <div className="skills_section">
          <h1 className='title_section_one'>Skills & Technologies</h1>
            <Slider {...settings}>
              {
              Skills.map((item,i)=>{
                return <Item key={i}  id={item.id} image={item.image} />
              })
              }
            </Slider>
        </div>
        <div id='projects' className="projects_section">
          <h1 className='title_section_one'>My Projects</h1>
            <Slider {...settingsProjects}>
              {
              Projects.map((items,i)=>{
                return <Items key={i}  id={items.id} image={items.image} title={items.title} description={items.description} tech1={items.tech1} tech2={items.tech2} tech3={items.tech3} code={items.code} />
              })
              }
            </Slider>
        </div>
        <div id='about' className="about_section">
          <h1 className="title_contact_about">About Me</h1>
          <p className="about_text">
            I'm Nesrin, a passionate full-stack developer from Tunisia with a deep commitment to building clean, efficient, and impactful web applications. I specialize in modern tech stacks like MERN, MEAN, and Spring Boot, and I thrive on transforming complex ideas into seamless digital experiences. Whether it's crafting responsive user interfaces or designing robust backend systems, I approach every project with creativity, precision, and a drive for excellence.
          </p>
          <p className="about_text">
            When I’m not coding, I focus on solving complex problems, advancing side projects, and staying current with the latest technological innovations.          </p>  
        </div>
        <div id='contact' className="contact_section">
          <div className="contacttitle">
            <h1 className="title_contact">Contact</h1>
            <p className="contact_text">Feel free to reach out!</p>
          </div>
          <div className="contactlinks">
            <span> <Mail/> Hopehorizon62@gmail.com </span>
            <span> <a href="https://github.com/SoftwareDevelloper" style={{display:'flex',alignItems:"center",gap:"10px"}}><Github/>Github</a></span>
            <span> <a href="https://www.linkedin.com/in/nesrin-jebali-788673305" style={{display:'flex',alignItems:"center",gap:"10px"}}><Linkedin/> Linkedin</a> </span>
          </div>

        </div>

    </>
  )
}

export default Home
