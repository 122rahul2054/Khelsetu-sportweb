// import React, { useState, useEffect } from "react";
// import Logo from "../../assets/logo.png"; // Update the path as necessary
// import { NavLink, Link } from "react-router-dom";
// import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
// import ResponsiveMenu from "./ResponsiveMenu"; // Adjust the path as necessary

// export const NavbarLinks = [
//   {
//     name: "Home",
//     link: "/",
//   },
//   {
//     name: "About",
//     link: "/about",
//   },
//   {
//     name: "Events",
//     link: "/blogs",
//   },
//   {
//     name: "Communities",
//     link: "/best-places",
//   },
//   {
//     name: "Discussion",
//     link: "/discussion",
//   },
//   {
//     name: "Signup",
//     link: "/signup",
//   },
// ];

// const Navbar = ({ handleOrderPopup }) => {
//   const [showMenu, setShowMenu] = useState(false);
//   const [profilePicture, setProfilePicture] = useState(null);

//   useEffect(() => {
//     const savedImage = localStorage.getItem("profilePicture");
//     if (savedImage) {
//       setProfilePicture(savedImage);
//     }
//   }, []);

//   const toggleMenu = () => {
//     setShowMenu(!showMenu);
//   };

//   return (
//     <nav className="fixed top-0 right-0 w-full z-50 bg-white/80 backdrop-blur-sm text-black shadow-md">
//       <div className="bg-gradient-to-r from-primary to-secondary text-white ">
//         <div className="container py-[2px] sm:block hidden">
//           <div className="flex items-center justify-between">
//             <p className="text-sm">"Connect to sports"</p>
//             <p>With Sport Connect</p>
//           </div>
//         </div>
//       </div>
//       <div className="container py-3 sm:py-0">
//         <div className="flex justify-between items-center">
//           <div className="flex items-center gap-4 font-bold text-2xl">
//             <Link to={"/"} onClick={() => window.scrollTo(0, 0)}>
//               <img src={Logo} alt="Logo" className="h-16" />
//             </Link>
//           </div>
//           {/* Hide this section on mobile (md and larger screens only) */}
//           <div className="hidden md:block">
//             <ul className="flex items-center gap-6">
//               {NavbarLinks.map((link) => (
//                 <li className="py-4" key={link.name}>
//                   <NavLink to={link.link} activeClassName="active">
//                     {link.name}
//                   </NavLink>
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div className="flex items-center gap-4">
//             {profilePicture && (
//               <Link to="/profile">
//                 <img
//                   src={profilePicture}
//                   alt="Profile"
//                   className="w-10 h-10 rounded-full border border-white shadow-lg cursor-pointer"
//                 />
//               </Link>
//             )}
//             <button
//               className="bg-gradient-to-r from-primary to-secondary hover:bg-bg-gradient-to-r hover:from-secondary hover:bg-primary transition-all duration-600 text-white px-3 py-1 rounded-full"
//               onClick={handleOrderPopup}
//             >
//               Join Now
//             </button>
//             <div className="md:hidden block">
//               {showMenu ? (
//                 <HiMenuAlt1
//                   onClick={toggleMenu}
//                   className="cursor-pointer transition-all"
//                   size={30}
//                 />
//               ) : (
//                 <HiMenuAlt3
//                   onClick={toggleMenu}
//                   className="cursor-pointer transition-all"
//                   size={30}
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* Include the ResponsiveMenu for smaller screens */}
//       <ResponsiveMenu showMenu={showMenu} setShowMenu={setShowMenu} />
//     </nav>
//   );
// };

// export default Navbar;



import React, { useState, useEffect } from "react";
import Logo from "../../assets/logo.png"; // Update the path as necessary
import { NavLink, Link } from "react-router-dom";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";

export const NavbarLinks = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Events",
    link: "/blogs",
  },
  {
    name: "Communities",
    link: "/best-places",
  },
  {
     name: "Discussion",
     link: "/discussion",
   },
  {
    name: "Signup", // Add Signup link
    link: "/signup",
  },
];

const Navbar = ({ handleOrderPopup }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);

  useEffect(() => {
    const savedImage = localStorage.getItem("profilePicture");
    if (savedImage) {
      setProfilePicture(savedImage);
    }
  }, []);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav className="fixed top-0 right-0 w-full z-50 bg-white/80 backdrop-blur-sm text-black shadow-md">
      <div className="bg-gradient-to-r from-primary to-secondary text-white ">
        <div className="container py-[2px] sm:block hidden">
          <div className="flex items-center justify-between">
            <p className="text-sm"> "Connect to sports" </p>
            <p> With Sport Connect </p>
          </div>
        </div>
      </div>
      <div className="container py-3 sm:py-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4 font-bold text-2xl">
            <Link to={"/"} onClick={() => window.scrollTo(0, 0)}>
              <img src={Logo} alt="Logo" className="h-16" />
            </Link>
          </div>
          <div className="hidden md:block">
            <ul className="flex items-center gap-6 ">
              {NavbarLinks.map((link) => (
                <li className="py-4" key={link.name}>
                  <NavLink to={link.link} activeClassName="active">
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-4">
            {profilePicture && (
              <Link to="/profile">
                <img
                  src={profilePicture}
                  alt="Profile"
                  className="w-10 h-10 rounded-full border border-white shadow-lg cursor-pointer"
                />
              </Link>
            )}
            <button
              className="bg-gradient-to-r from-primary to-secondary hover:bg-bg-gradient-to-r hover:from-secondary hover:bg-primary transition-all duration-600 text-white px-3 py-1 rounded-full"
              onClick={handleOrderPopup}
            >
              Join Now
            </button>
            <div className="md:hidden block">
              {showMenu ? (
                <HiMenuAlt1
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all"
                  size={30}
                />
              ) : (
                <HiMenuAlt3
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all"
                  size={30}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;