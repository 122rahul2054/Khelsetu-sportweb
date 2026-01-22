import React from "react";
import BlogsComp from "../components/Blogs/BlogsComp";
import Location from "../components/Location/Location";

const About = () => {
  return (
    <>
      <div className="container pt-14">
        <div className="py-10">
          <h1 className=" my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
            About us
          </h1>
          <p>
          "Welcome to our Sports Community – a vibrant hub where athletes, fans, coaches, and enthusiasts unite over a shared love for sports. Our community offers a platform for all sports fans to stay updated with the latest news, game schedules, and event highlights across a variety of sports. Here, you can explore training resources, connect with fellow sports lovers, and engage in discussions to share tips, experiences, and inspiration.
         </p>
          <br />
          <p>
          Whether you’re a seasoned athlete, an aspiring player, or a passionate supporter, our community is dedicated to promoting sportsmanship, teamwork, and the joy of competition. Join us in building a supportive space where everyone can learn, grow, and celebrate the excitement of sports together!"
          </p>
        </div>
      </div>
      <Location />
      <BlogsComp />
    </>
  );
};

export default About;
