import React from "react";

const About = () => {
  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <h1 className="text-3xl font-bold px-2 mb-5">About</h1>
      <div className="space-y-4 bg-slate-100 px-4">
        <p>
          Hello, I'm Maira, a passionate Web developer. With a background in IT,
          I strive to create impactful and visually stunning Software solutions
          that leave a lasting impression.
        </p>
        <br />
        <h1 className="text-green-500 font-semibold text-xl">
          Skills & Expertise
        </h1>
        <p>
          I'm a skilled Front-End Developer with 1.5 years of professional
          experience in designing and developing user-friendly web applications.
        </p>
        <br />
        <h1 className="text-green-500 font-semibold text-xl">
          Professional Experience
        </h1>
        <p>
          I've worked on multiple projects and had the chance to grow my skills
          while working with two great companies. Currently, I'm proud to be
          part of the team at G7 Technologies.
        </p>
        <br />
        <h1 className="text-green-500 font-semibold text-xl">
          Mission Statement
        </h1>
        <p>
          My mission is to leverage my skills and creativity to deliver
          innovative web development solutions that exceed client expectations
          and contribute positively to the digital landscape. I am committed to
          continuous learning and growth, always seeking new challenges and
          opportunities to expand my horizons.
        </p>
      </div>
      <br />
      <hr className="h-[3px] my-4 bg-gray-200 border-0 dark:bg-gray-700" />
    </div>
  );
};

export default About;
