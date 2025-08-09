import main_photo from '../assets/portofoglio.jpg'
import CustomButton from '../components/CustomButton'
import CV from '../assets/CV.pdf'
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import IconContainer from '../components/IconContainer';

const Home = () => {
  return (
    <div className='min-h-screen flex md:flex-row flex-col justify-between items-center bg-black text-white w-full font-serif p-4 md:px-20'>

      <div className='md:ml-15 md:w-1/2 w-full px-8 flex flex-col justify-center'>
        <div className='font-extrabold md:text-[55px] text-[30px]'>Liriana Dhamo</div>
        <div className='font-extrabold md:text-[32px] text-[20px] mb-5'>Junior FullStack Developer</div>
        <p className='font-bold md:text-[16px] sm:text-[12] mb-5'>
        Junior Full-Stack Developer with solid skills in HTML, CSS, and JavaScript. Experienced in backend development using Python and actively expanding expertise in the MERN stack. Familiar with version control tools such as Git and GitHub.
        </p>
        <a href={CV} download='Liriana_Dhamo_CV' target='_blank'>
          <CustomButton title='Download CV'/>
        </a>

        <div className='mt-12 lg:w-1/5 md:1/2 w-1/3 flex justify-between'>
            <IconContainer link='https://web.facebook.com/liriana.dhamo' children={<FaFacebookF />}/>
            <IconContainer link='https://www.linkedin.com/in/liriana-dhamo-895bab292/' children={<FaLinkedinIn />}/>
            <IconContainer link='https://github.com/LirianaDhamo' children={<FaGithub />}/>
        </div>
      </div>

    <div className='md:w-1/2 flex justify-center mt-8'>
      <img src={main_photo} alt="Fotoja e pare" className='w-100 h-100 rounded-full object-cover' 
      />
    </div>
    </div>
  )
}

export default Home