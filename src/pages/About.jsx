import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import IconContainer from '../components/IconContainer';

const About = () => {
  const skills = [
    { name: 'HTML', icon: 'bx bxl-html5' },
    { name: 'CSS', icon: 'bx bxl-css3' },
    { name: 'JavaScript', icon: 'bx bxl-javascript' },
    { name: 'React', icon: 'bx bxl-react' },
    { name: 'Next.js', icon: 'bx bxl-nextjs' },
    { name: 'Vue.js', icon: 'bx bxl-vuejs' },
    { name: 'Python', icon: 'bx bxl-python' },
    { name: 'Django', icon: 'bx bxl-python' },
    { name: 'PHP', icon: 'bx bxl-php' },
    { name: 'TailwindCSS', icon: 'bx bxl-css3' },
    { name: 'MySQL', icon: 'bx bxl-mysql' },
    { name: 'MongoDB', icon: 'bx bxs-data' },
    { name: 'Git', icon: 'bx bxl-git' },
  ];

  return (
    <div className="min-h-screen bg-black">
      <section className="min-h-screen px-[9%] pt-24 pb-16 flex flex-col items-center">
        <h1 className="text-5xl font-bold text-[var(--main-color)] mb-12 text-center animate-fadeIn">About Me</h1>
        <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8">
          <div className="flex-1 bg-gray-900 p-8 rounded-2xl border-2 border-[var(--main-color)] transform hover:shadow-[0_0_15px_#7cf03d] transition-all duration-300 animate-fadeIn">
            <h2 className="text-3xl font-semibold text-white mb-4">Liriana Dhamo</h2>
            <p className="text-gray-300 text-base mb-4">
              I am a dedicated Junior Full-Stack Developer with solid experience in building engaging, user-friendly web applications. My expertise includes frontend technologies such as HTML, React, Next.js, Vue.js, and JavaScript, supported by practical projects like my Portofoglio (React) and Next.js-Games repositories.
            </p>
            <p className="text-gray-300 text-base">
              On the backend, I work proficiently with Python-Django, Node.js, and PHP, demonstrated in projects like Tour-Gide (Python-Django) and Notebook (Node.js). I am also skilled in styling with CSS and TailwindCSS, and managing databases including MySQL and MongoDB.
              Currently, I focus on mastering the MERN stack (MongoDB, Express.js, React, Node.js), aiming to deliver scalable and efficient full-stack solutions. I am passionate about continuous learning and collaboration, and enjoy transforming ideas into real-world applications.
            </p>
          </div>
          <div className="flex-1 bg-gray-900 p-8 rounded-2xl border-2 border-[var(--main-color)] transform hover:shadow-[0_0_15px_#7cf03d] transition-all duration-300 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-semibold text-white mb-6">My Skills</h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                >
                  <i className={`bx ${skill.icon} text-2xl text-[var(--main-color)]`}></i>
                  <span className="text-white text-base">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex space-x-4 animate-fadeIn" style={{ animationDelay: '0.4s' }}>


          <div className='mt-12 lg:w-1/5 md:1/2 w-1/3 flex justify-between'>
            <IconContainer link='https://web.facebook.com/liriana.dhamo' children={<FaFacebookF />}/>
            <IconContainer link='https://www.linkedin.com/in/liriana-dhamo-895bab292/' children={<FaLinkedinIn />}/>
            <IconContainer link='https://github.com/LirianaDhamo' children={<FaGithub />}/>
        </div>
        </div>
      </section >
    </div >
  );
}

export default About