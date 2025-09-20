import React from "react";
import { IoLogoFacebook } from "react-icons/io";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

import { AiFillHtml5 } from "react-icons/ai";
import { FaCss3Alt } from "react-icons/fa6";
import { TbBrandJavascript } from "react-icons/tb";
import { RiReactjsLine } from "react-icons/ri";

import { ReactTyped } from "react-typed";

import pic from '../../public/photo.avif';

const Home = () => {
  return (
    <>
      <div name="Home" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div className="flex flex-col md:flex-row space-x-4">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              {/* <span className="text-red-700 font-bold">Developer</span> */}
              <ReactTyped
                className="text-red-700 font-bold"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              I'm Maira Waheed Frontend Developer in Gujranwala Pakistan. I am a
              passionate Front-End Web Developer. With expertise in creating
              applications for both Android and iOS.
            </p>
            <br />
            {/* social media icons */}
            <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
              <div className="space-y-2">
                <h1 className="font-bold">Available on</h1>
                <ul className="flex space-x-5">
                  <a href="https://www.facebook.com/" target="-blank">
                    <li>
                    <IoLogoFacebook className="text-2xl cursor-pointer" />
                  </li>                  
                  </a>

                  <a href="https://www.instagram.com/" target="-blank">
                    <li>
                    <FaInstagramSquare className="text-2xl cursor-pointer" />
                  </li>
                  </a>

                  <a href="https://www.youtube.com/" target="-blank">
                    <li>
                    <FaYoutube className="text-2xl cursor-pointer" />
                  </li>
                  </a>

                  <a href="https://pk.linkedin.com/" target="-blank">
                    <li>
                    <FaLinkedin className="text-2xl cursor-pointer" />
                  </li>
                  </a>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold">Currently working on</h1>
                <div className="flex space-x-5">
                  <AiFillHtml5 className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  <FaCss3Alt className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  <TbBrandJavascript className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  <RiReactjsLine className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1">
          <img src={pic} className="rounded-full md:w-[450px] md:h-[450px]" />
          </div>
        </div>
      </div>
      
      <hr className="h-[3px] my-8 bg-gray-200 border-0 dark:bg-gray-700"/>

    </>
  );
};

export default Home;
