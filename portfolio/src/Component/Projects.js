import project2 from '../assest/blogApp.jpeg';
import project1 from '../assest/ecommerce.jpeg';
import project3 from '../assest/elearnig.png';
import project4 from '../assest/projet4.png';

let Projects = [
  {
    id: 1,
    image: project1,
    title: 'E-commerce Website',
    description:
      'A full-stack e-commerce platform that enables users to browse, add to cart, and purchase products securely. Built with React, Node.js, and MongoDB for fast performance and scalability.',
    tech1: 'React',
    tech2: 'Node.js',
    tech3: 'MongoDB',
    demo: 'https://deployingecommerce-3.onrender.com/',
    code: 'https://github.com/SoftwareDevelloper/deployingEcommerce.git'
  },
  {
    id: 2,
    image: project2,
    title: 'Blog App',
    description:
      'A dynamic blogging platform where users can create, edit, and manage posts in real time. Developed using React for the front-end and Spring Boot with MySQL for the back-end.',
    tech1: 'React',
    tech2: 'Spring Boot',
    tech3: 'MySQL',
    demo: '',
    code: 'https://github.com/SoftwareDevelloper/Blog-App'
  },
  {
    id: 3,
    image: project3,
    title: 'E-learning Platform',
    description:
      'An adaptive e-learning web app that personalizes content based on student level, helping learners progress efficiently. Built with React and Spring Boot connected to a MySQL database.',
    tech1: 'React',
    tech2: 'Spring Boot',
    tech3: 'MySQL',
    demo: '',
    code: 'https://github.com/SoftwareDevelloper/Smartech'
  },
  {
    id: 4,
    image: project4,
    title: 'Italo Fish Website',
    description:
      'A modern seafood catalog website featuring fresh fish products with secure online payment. Designed for responsiveness and smooth UX using React, Vite, and Tailwind CSS.',
    tech1: 'React + Vite',
    tech2: 'Tailwind CSS',
    tech3: 'MongoDB',
    demo: '',
    code: 'https://github.com/SoftwareDevelloper/Smartech'
  }
];

export default Projects;
