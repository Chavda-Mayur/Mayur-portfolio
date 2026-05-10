import React, { useRef } from 'react'
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import profile from "./assets/pro.jpeg";
import { FaLinkedinIn , FaGithub  } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import profileImg from "./assets/full.png";
import { IoPerson } from "react-icons/io5";
import { FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { SiKnowledgebase } from "react-icons/si";
import EducationCards from './components/EducationCard';
import resume from "./assets/chavdamayur.jpg"
import project1 from "./assets/project-1.png"
import project2 from "./assets/project-2.png"
import project3 from "./assets/project-3.png"
import "./App.css";
import { motion } from "framer-motion";


function App() {

    const [open, setOpen] = useState(false);
  
    useEffect(() => {
      if (open) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
    }, [open]);
  
    const closeMenu = () => setOpen(false);

    const form = useRef();
  
    const sendEmail = (e) => {
      e.preventDefault();
  
      emailjs
        .sendForm(
          "service_aa8994l",
          "template_82r4j8k",
          form.current,
          "2rrr9DWH66-u_DDtu"
        )
        .then(
          () => {
            alert("Message Sent ✅");
            form.current.reset();
          },
          () => {
            alert("Failed ❌");
          }
        );
    };


   

  return (
 <>
     <motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
></motion.div>
<div>
  <nav className="fixed w-full z-50 bg-[#1e2024]/95 backdrop-blur-md shadow-lg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16 sm:h-20">

        <div className="flex items-center gap-3 sm:gap-5">
          <img
            src={profile}
            alt="profile"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-600"
          />
          <h1 className="text-white text-xl sm:text-2xl font-bold">
            HELLO!
          </h1>
        </div>

        <div className="hidden lg:flex gap-6 xl:gap-8 text-gray-300 text-sm xl:text-base">
          <a href="#" className="hover:text-white transition">I AM</a>
          <a href="#EDUCATION" className="hover:text-white transition">EDUCATION</a>
          <a href="#CERTIFICATE" className="hover:text-white transition">CERTIFICATE</a>
          <a href="#PROJECT" className="hover:text-white transition">PROJECT</a>
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            RESUME
          </a>
          <a href="#SKILLS" className="hover:text-white transition">SKILLS</a>
          <a href="#CONTACT" className="hover:text-white transition">CONTACT</a>
        </div>

        <div className="hidden lg:block">
          <a href="#CONTACT" className="text-red-500 font-bold border border-gray-700 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition">
            HIRE ME
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden text-white"
        >
          <Menu size={26} />
        </button>

      </div>
    </div>
  </nav>

  {open && (
    <div
      className="fixed inset-0 bg-black/60 z-40"
      onClick={closeMenu}
    ></div>
  )}

  <div
    className={`fixed top-0 right-0 h-full w-[85%] max-w-xs bg-gradient-to-b from-[#1e2024] to-[#23272b] shadow-xl z-50 transform transition-transform duration-500 ${
      open ? "translate-x-0" : "translate-x-full"
    }`}
  >
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <img
          src={profile}
          alt="profile"
          className="w-12 h-12 rounded-full border border-gray-600"
        />
        <button onClick={closeMenu} className="text-pink-500">
          <X size={26} />
        </button>
      </div>

      <p className="text-gray-400 mb-6 text-sm leading-relaxed">
Hello! I'm Mayur Chavda, a Full Stack Developer passionate about building innovative and scalable web solutions. I am available for freelance opportunities.
      </p>

      <hr className="border-gray-700 mb-6" />

      <div className="flex flex-col gap-5 text-gray-300 font-medium">
        <a href="#" onClick={closeMenu} className="hover:text-white">I AM</a>
        <a href="#EDUCATION" onClick={closeMenu} className="hover:text-white">EDUCATION</a>
        <a href="#CERTIFICATE" onClick={closeMenu} className="hover:text-white">CERTIFICATE</a>
        <a href="#PROJECT" onClick={closeMenu} className="hover:text-white">PROJECT</a>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="hover:text-white"
        >
          RESUME
        </a>
        <a href="#SKILLS" onClick={closeMenu} className="hover:text-white">SKILLS</a>


        <a href="#CONTACT" onClick={closeMenu} className="hover:text-white">CONTACT</a>
      </div>

      <div className="mt-8">
        <a href="#CONTACT" onClick={closeMenu} className="text-red-500 font-bold hover:text-white transition">
          HIRE ME
        </a>
      </div>

    </div>
  </div>
</div>

  <div>
      <section  className="w-full min-h-screen bg-[#1e2024] text-white pt-34 pb-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-3">

                
            <div className="space-y-6 text-center lg:text-left hover:scale-98
             transition duration-300 shadow-2xl 
               rounded-xl p-5  w-full lg:w-1/2">
              <div className="w-14 h-14 bg-pink-600 rounded-full flex items-center
               justify-center mx-auto lg:mx-0 text-2xl">
            <IoPerson  />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I'm <br />
                <span className="text-pink-600 ">Mayur</span>
              </h1>
              
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Full stack developer with a passion for creating innovative web solutions.
              </p>

              <div className="space-y-3 text-gray-300 text-sm md:text-lg text-[clamp(24px,5vw,60px)] ">
              <div className="flex items-center gap-2">
               <SiKnowledgebase /> <p> Full Stack Developer</p>
              </div>
              <div className="flex items-center gap-2">
                 <FaEnvelope/> <p className='break-all'> chavdamayur7376@gmail.com </p>
              </div>
              <div className="flex items-center gap-2">
              <FaLocationDot /> <p> Surat , Gujarat</p>
              </div>
            </div>

               </div>

            <div className="lg:w-1/2 w-full flex justify-center ">
            <div className="shadow-2xl border-22 border-[#1e2024] rounded-xl hover:scale-98"> 

              <img
                src={profileImg}
                alt="hero"
                className=" lg:max-w-full  shadow-2xl  
                 transition duration-300"
              />
            </div>
            </div>

          </div>
             <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left 
             transition duration-300 shadow-2xl 
               rounded-xl p-6 mt-4">
                <div className="space-y-3 text-gray-300 text-sm md:text-lg text-[clamp(24px,5vw,60px)] ">
                  <p>Download my curriculum vitae:</p>

                  <div className="flex justify-around pt-4 flex-wrap gap-4 space-y-3">
                    <div className=" hover:scale-95 transition duration-300">
                      <a href={resume} target="_blank" rel="noopener noreferrer" className="bg-[#1e2024] shadow-xl p-3 border border-gray-700
                       text-white font-bold py-2 px-4 rounded hover:shadow-inner hover:bg-[#313846] hover:text-pink-600 transition">
                        Download CV
                      </a>
                    </div>
                    <div className="hover:scale-105 transition duration-300">
                      <a href="#CONTACT"  className="bg-[#1e2024] shadow-xl p-3 border border-gray-700
                       text-white font-bold py-2 px-4 rounded hover:shadow-inner hover:bg-[#313846] hover:text-pink-600 transition">
                        Contact ME
                      </a>
                    </div>
                  </div>
                </div>
               </div>

        </div>
      </section>
    </div>
  <section id="EDUCATION" className="bg-[#1e2024] text-white py-20 px-6">

      <div className="max-w-6xl mx-auto space-y-9">
             <div className="text-center mb-16">
         
         
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200">
            My Education
          </h2>
        </div>

        <EducationCards 
          image="https://migrationpolicycentre.eu/wp-content/uploads/2020/06/classroom-2093744_1920.jpg"
         std='10th'
          school="S.M.D.M.SCHOOL"
          year="2020 - 2021"
          percentage=" percentage :- 59%"
          
        />

        <EducationCards
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7_oumAKw1kUJZU4q2brM276BjKOBpCfbO9g&s"
          std='12th '
          school="S.M.D.M.SCHOOL"
          year="2022 - 2023"
            percentage=" percentage :- 75%"
        />
  <div className="text-center mb-20 mt-20">
         
          <h2 id="CERTIFICATE" className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200">
            My Certificate
          </h2>
        </div>

        <EducationCards
          image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            school='Dream High Institute'
           std="Full Stack Developer"
          year="2025 - 2026"
        
        />

      </div>

    </section>

       <div className="">
        <div id="PROJECT" className="px-4 md:px-10 py-10 bg-[#1e2024] ">
             <div className="text-center mb-30">
           
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 ">
    My Projects
            </h2>
          </div>
  <div className="grid gap-8 
                  grid-cols-1 
                  sm:grid-cols-2 
                  lg:grid-cols-3">

    <div className="bg-[#1e202c] rounded-2xl overflow-hidden shadow-lg hover:scale-98 transition duration-300">
           
         <a href="https://growthgo-5yzl.vercel.app/">
       <img 
        src={project1} 
        alt="card" 
        className="w-full h-60 object-cover"
      />
       </a>
      <div className="p-6 space-y-4">
        <p className="text-pink-500 text-sm">AI Project  - Digital marketing</p>

        <h2 className="text-xl md:text-2xl font-semibold text-white">
      A  Digital Marketing Web Application as part of a team project, designed to streamline
and manage online marketing activities.
        </h2>

       
      </div>
    </div>

  <div className="bg-[#1e202c] rounded-2xl overflow-hidden shadow-lg hover:scale-98 transition duration-300">
      <a href="https://bostrap-1.vercel.app/">
        <img 
          src={project2} 
          alt="card" 
          className="w-full h-60 object-cover"
        />
      </a>

      <div className="p-6 space-y-4">
        <p className="text-pink-500 text-sm">SAAS UI PROJECT</p>

        <h2 className="text-xl md:text-2xl font-semibold text-white">
         Built a fully responsive Saas project using HTML, CSS, and Bootstrap
Designed product listing pages and user-friendly interface.

        </h2>

    
      </div>
    </div>

      <div className="bg-[#1e202c] rounded-2xl overflow-hidden shadow-lg hover:scale-98 transition duration-300">
     <a href="https://web-3-sziy.vercel.app/"> <img 
        src={project3} 
        alt="card" 
        className="w-full h-60 object-cover"
      />
      </a>
      <div className="p-6 space-y-4">
        <p className="text-pink-500 text-sm">First Project HTML/CSS</p>

        <h2 className="text-xl md:text-2xl font-semibold text-white">
         Web3 cryptocurrency landing page using HTML5 and CSS3. The project features a professional UI/UX design inspired by modern  an crypto platforms.
        </h2>

      </div>
    </div>


  </div>
</div>
      </div>

      <section id="SKILLS" className="bg-[#1e2024] py-20 px-4 md:px-10">
  <div className="max-w-6xl mx-auto">

  <div className="text-center mb-23">

   <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200">
             My Technical Skills
          </h2>
  </div>
  

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
        <h3 className="text-xl font-semibold text-red-500 mb-4">
          Frontend Development
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li> HTML</li>
          <li> CSS</li>
          <li> JavaScript</li>
          <li> Bootstrap</li>
          <li> Tailwind CSS</li>
          <li> React.js (Responsive Design)</li>
        </ul>
      </div>

      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
        <h3 className="text-xl font-semibold text-red-500 mb-4">
          Backend Development
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li> Node.js</li>
          <li> Express.js</li>
          <li> REST APIs</li>
        </ul>
      </div>

      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
        <h3 className="text-xl font-semibold text-red-500 mb-4">
          Database
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li> MongoDB</li>
          <li> MySQL</li>
        </ul>
      </div>

      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
        <h3 className="text-xl font-semibold text-red-500 mb-4">
          Tools & Platforms
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li> Git</li>
          <li> GitHub</li>
          <li> Vercel</li>
          <li> VS Code</li>
        </ul>
      </div>

      <div className="bg-[#23272b] p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
        <h3 className="text-xl font-semibold text-red-500 mb-4">
          Other Skills
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li> WordPress (Basic)</li>
          <li> Problem Solving</li>
          <li> Team Collaboration</li>
        </ul>
      </div>

    </div>
  </div>
</section>
  
      <div id="CONTACT" className="bg-[#1e2024] min-h-screen py-13 px-4">
  
     <div className="text-center mb-30">
           
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 ">
          Contact With Me
            </h2>
          </div>
        <div className="max-w-7xl mx-auto 
                        flex flex-col lg:flex-row 
                        gap-10">
  
                          
  
          <div className="w-full lg:w-[35%] 
                          bg-[#23272b] 
                          rounded-2xl 
                          p-8 shadow-2xl">
  
            <img
              src="https://rainbowit.net/themes/inbio/wp-content/uploads/2021/08/contact1.png"
              alt="contact"
              className="w-full h-[250px] object-cover rounded-xl hover:scale-95 transition duration-300"
            />
  
            <h2 className="text-3xl font-bold text-white mt-6">
              Chavda Mayur
            </h2>
  
            <p className="text-gray-400 mt-2">
              Full Stack Developer
            </p>
  
            <p className="text-gray-400 mt-6 leading-8 text-[20px] break-words">
              I am available for freelance work. Connect with me via and call in to my account.
            </p>
  
            <div className="mt-6 text-gray-300 space-y-2">
  
              <p>
                Phone:
                <span className="text-white">
                  {" "}+91 9023559011
                </span>
              </p>
  
              <p className="break-words">
                Email:
                <span className="text-white">
                  {" "}chavdamayur7376@gmail.com
                </span>
              </p>
  
              <div className="mt-8">
  
                <h3 className="text-gray-400 mb-5 tracking-wider">
                  FIND WITH ME
                </h3>
  
                <div className="flex items-center justify-around flex-wrap">
  
                  <a
                    href="https://www.linkedin.com/in/mayur-chavda-b157a035a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[30px] bg-[#1e2024] p-4 rounded-2xl 
                               text-gray-300 hover:text-white 
                               hover:bg-[#262d34] 
                               hover:scale-105 
                               transition duration-300 cursor-pointer shadow-lg"
                  >
                    <FaLinkedinIn />
                  </a>
  
   <a
                    href="https://github.com/Chavda-Mayur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[30px] bg-[#1e2024] p-4 rounded-2xl 
                               text-gray-300 hover:text-white 
                               hover:bg-[#262d34] 
                               hover:scale-105 
                               transition duration-300 cursor-pointer shadow-lg"
                  >
                    <FaGithub />
                  </a>
  
                </div>
  
              </div>
  
            </div>
  
          </div>
  
          <form
            ref={form}
            onSubmit={sendEmail}
            className="w-full lg:w-[65%] 
                       bg-[#23272b] 
                       rounded-2xl 
                       p-6 md:p-10 shadow-2xl"
          >
  
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  
              <div>
                <label className="text-gray-400 text-sm tracking-wider">
                  YOUR NAME
                </label>
  
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full mt-2 bg-[#1e2024]
                             border border-gray-700
                             rounded-lg p-4 text-white
                             outline-none
                             focus:border-pink-500"
                />
              </div>
  
              <div>
                <label className="text-gray-400 text-sm tracking-wider">
                  PHONE NUMBER
                </label>
  
                <input
                  type="text"
                  name="phone"
                  required
                  className="w-full mt-2 bg-[#1e2024]
                             border border-gray-700
                             rounded-lg p-4 text-white
                             outline-none
                             focus:border-pink-500"
                />
              </div>
  
            </div>
  
            <div className="mt-6">
              <label className="text-gray-400 text-sm tracking-wider">
                EMAIL
              </label>
  
              <input
                type="email"
                name="user_email"
                required
                className="w-full mt-2 bg-[#1e2024]
                           border border-gray-700
                           rounded-lg p-4 text-white
                           outline-none
                           focus:border-pink-500"
              />
            </div>
  
            <div className="mt-6">
              <label className="text-gray-400 text-sm tracking-wider">
                SUBJECT
              </label>
  
              <input
                type="text"
                name="subject"
                required
                className="w-full mt-2 bg-[#1e2024]
                           border border-gray-700
                           rounded-lg p-4 text-white
                           outline-none
                           focus:border-pink-500"
              />
            </div>
  
            <div className="mt-6">
              <label className="text-gray-400 text-sm tracking-wider">
                YOUR MESSAGE
              </label>
  
              <textarea
                rows="6"
                name="message"
                required
                className="w-full mt-2 bg-[#1e2024]
                           border border-gray-700
                           rounded-lg p-4 text-white
                           resize-none
                           outline-none
                           focus:border-pink-500"
              ></textarea>
            </div>
  
            <button
              type="submit"
              className="w-full mt-8 bg-[#1e2024]
                         text-pink-500 py-4 rounded-xl
                         hover:scale-[1.02]
                         transition duration-300
                         hover:bg-[#262d34]
                         hover:text-white
                         shadow-xl"
            >
              SEND MESSAGE
            </button>
  
          </form>
  
        </div>
  
      </div>

   
 </>
     
  
  );
}

export default App;