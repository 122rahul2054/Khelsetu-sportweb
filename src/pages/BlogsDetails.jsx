import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { FaBasketballBall } from "react-icons/fa"; // Importing a sports icon
import BlogsComp from "../components/Blogs/BlogsComp";

const EventDetails = (props) => {
  const location = useLocation();
  const { image, date, title, description, author } = location.state;

  const [interestCount, setInterestCount] = useState(347);
  const [showPopup, setShowPopup] = useState(false);
  const [animateCount, setAnimateCount] = useState(false);

  const handleInterestClick = () => {
    setAnimateCount(true);
    setInterestCount(interestCount + 1);
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);

    setTimeout(() => {
      setAnimateCount(false);
    }, 1000);
  };

  return (
    <div className="pt-20 bg-gray-100">
      <div className="container mx-auto p-4">
        {/* Header Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex-1 text-center">
              <h1 className="text-3xl font-semibold mb-2 text-teal-600">{title}</h1>
              {/* Motivational Sports Quotes */}
              <p className="text-gray-600 text-sm mb-2 italic">
                "The harder the battle, the sweeter the victory."
              </p>
              <p className="text-gray-600 text-sm mb-2 italic">
                "Champions keep playing until they get it right."
              </p>
              <p className="text-gray-600 text-sm mb-2">
                Sun 27 Oct 2024 at 8:00 PM | Your Place and Your Time: India
              </p>
            </div>
            {/* Sports Icon */}
            <div className="w-24 h-24 flex items-center justify-center">
              <FaBasketballBall className="text-teal-600 text-6xl" />
            </div>
          </div>
        </div>

        {/* Share and Interest Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-2 md:mb-0">
              <a href="#" className="mr-4 text-teal-500 hover:underline">Share on Facebook</a>
              <a href="#" className="text-teal-500 hover:underline">Share on Twitter</a>
            </div>
            <div className="flex items-center">
              <p className={`text-gray-600 text-sm mr-2 ${animateCount ? "animate-bounce text-teal-600" : ""}`}>
                {interestCount} People have shown interest recently
              </p>
              <button 
                className="bg-teal-500 text-white py-2 px-4 rounded-lg transition duration-300 hover:bg-teal-600 hover:scale-105 transform"
                onClick={handleInterestClick}
              >
                Interested?
              </button>
            </div>
          </div>
        </div>

        {/* Event Image */}
        <div className="h-[300px] overflow-hidden mb-6 rounded-lg shadow-md">
          <img
            src={image}
            alt={title}
            className="mx-auto h-[300px] w-full object-cover transition duration-700 hover:scale-110"
          />
        </div>

        {/* Event Details */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <p className="text-gray-600 text-sm py-3">
            By {author} on {date}
          </p>
          <h1 className="text-2xl font-semibold mb-4">{title}</h1>
          <p className="text-gray-700">{description}</p>
        </div>

        {/* Why Should You Attend Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2 text-teal-600">Why should you attend?</h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li className="mb-2">Experience the thrill and excitement of live sports events!</li>
            <li className="mb-2">Enjoy a fun and competitive atmosphere with friends and family!</li>
            <li>Witness top-level athletes showcase their skills and strategies!</li>
          </ul>
        </div>

        {/* All Blogs Section */}
        <BlogsComp />
      </div>

      {/* Popup for Interest Added */}
      {showPopup && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-teal-500 text-white py-2 px-4 rounded-lg shadow-lg transition duration-300 ease-out animate-fade-in">
          Interest added successfully!
        </div>
      )}
    </div>
  );
};

export default EventDetails;
