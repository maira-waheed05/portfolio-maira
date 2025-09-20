import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
const Portfolio = () => {
  const cardItem = [
    {
      id: 1,
      name: "𝓦𝓮𝓫 𝓓𝓮𝓼𝓲𝓰𝓷",
    },
    {
      id: 2,
      name: "𝓖𝓻𝓪𝓹𝓱𝓲𝓬𝓼 𝓓𝓮𝓼𝓲𝓰𝓷",
    },
    {
      id: 3,
      name: "𝓢𝓸𝓬𝓲𝓪𝓵 𝓜𝓮𝓭𝓲𝓪",
    },
    {
      id: 4,
      name: "𝓐𝓹𝓹 𝓓𝓮𝓼𝓲𝓰𝓷",
    },
    {
      id: 5,
      name: "𝓓𝓲𝓰𝓲𝓽𝓪𝓵 𝓜𝓪𝓻𝓴𝓮𝓽𝓲𝓷𝓰",
    },
    {
      id: 6,
      name: "𝓒𝓸𝓷𝓽𝓮𝓷𝓽 𝓦𝓻𝓲𝓽𝓲𝓷𝓰",
    },
  ];
  // max-w-screen-2xl container mx-auto px-4 md:px-20 my-16
  return (
    <div name="Projects" className="max-w-screen-2xl container mx-auto md:px-10 px-4 my-16">
      <div>
        <h1 className="text-3xl px-4 font-bold mb-5">Portfolio</h1>
        <span className="underline px-6 font-semibold">Featured Projects</span>
        <div className="grid grid-cola-1 md:grid-cols-4 px-2 gap-3 my-5">
          {cardItem.map(({ id, name }) => (
            <div
              className="md:w-[300px] md:h-[280px] bg-slate-100 rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300 border-[2px] border-gray-200 my-5 gap-3"
              key={id}
            >
              <div className="px-2 font-semibold text-xl mb-2">{id}</div>
              {/* <img
                src={logo}
                className="w-[120px] h-[120px] p-1 rounded-full"
              /> */}
              <br />
              <div>
                <div className="px-2 font-bold text-red-500 text-2xl mb-2">{name}</div>
                <br />
                <p className="text-gray-700 px-2">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
              </div>
              <br />
              <a  href="" target="-blank">
                <p className="text-green-400 hover:text-green-800 px-6 hover:scale-110 duration-200 gap-2 flex items-center ">𝓡𝓮𝓪𝓭 𝓜𝓸𝓻𝓮 <FaArrowRightLong /></p>
                </a>
              {/* <div className="px-6 py-4 space-x-4 justify-around">
                <button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2  rounded">Video</button>
                <button className="bg-green-500 hover:bg-green-700 text-white px-4 py-2  rounded">Source Code</button>
              </div> */}
            </div>
          ))}
        </div>
      </div>
      <hr className="h-[3px] my-4 bg-gray-200 border-0 dark:bg-gray-700"/>
    </div>
  );
};

export default Portfolio;
