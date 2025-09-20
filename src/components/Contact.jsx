import React from "react";
import emailjs from '@emailjs/browser';
import { useRef } from 'react';
const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_flo4lip', 'template_6wa15ws', form.current, {
        publicKey: 'zEBX-yB2DJCQGRiTM',
      })
      .then(
        () => {
          alert('Message sent successfully!');
        },
        (error) => {
          alert(error.text);
        },
      );
  };
  return (
    <>
      <div name="Contact" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
        <h1 className="text-3xl font-bold mb-5">Contac Me</h1>
        <span>Please fill out the form below to contact me</span>
        <div className="flex flex-col items-center justify-center mt-10">
          <form ref={form} onSubmit={sendEmail} className="w-96 bg-slate-200 px-8 py-6 rounded-xl">
            <h1 className="font-semibold text-xl mb-4">Send Your Message</h1>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">FullName</label>
              <input
                className="shadow appearance-none bg-slate-100 border border-gray-200 rounded-lg  py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="text"
                name="name"
                id="name"
                placeholder="Enter your full name"
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Email Address</label>
              <input
                className="shadow appearance-none bg-slate-100 border border-gray-200 rounded-lg  py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="email"
                 name="email"
                id="email"
                placeholder="Enter your email address"
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Message</label>
              <textarea
                className="shadow appearance-none bg-slate-100 border border-gray-200 rounded-lg  py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="submit"
                name="message"
                id="message"
                
                placeholder="Type Youe Query Here"
              />
            </div>
            <button type="submit" className="bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300">Send</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
