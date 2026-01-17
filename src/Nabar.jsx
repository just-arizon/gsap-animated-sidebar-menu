import { useState } from "react";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";
import img5 from "./assets/img5.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Navbar = () => {
  const [isClick, setIsClick] = useState(false);
  const [activeLink, setActiveLink] = useState(null);

  const imageGroups = {
    home: ["home-1"],
    project: ["project-1", "project-2"],
    about: ["about-1", "about-2"],
  };

  useGSAP(() => {
    if (isClick) {
      gsap.set(".imgs-wrapper img", {
        clipPath: "inset(0% 100% 0% 0%)",
      });
    }
  }, [isClick]);

 useGSAP(() => {
  if (!activeLink) {
    gsap.to(".imgs-wrapper img", {
      clipPath: "inset(0% 100% 0% 0%)",
      duration: 0.5,
      ease: "power2.out",
    });
  }
}, [activeLink]);


  useGSAP(() => {
    if(activeLink && imageGroups[activeLink]){
        
        imageGroups[activeLink].forEach((id) => {
            gsap.to(`[data-id='${id}']`, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power2.inOut",
            })
        })
        
    }
  }, [activeLink])

  return (
    <nav className="fixed w-full p-10 z-40 flex items-center justify-between text-white">
      <h1 className="text-2xl">arizon</h1>
      <div
        onClick={() => setIsClick(!isClick)}
        className="cursor-pointer relative z-50"
      >
        {isClick ? "CLOSE" : "menu"}
      </div>

      <div
        className={`${
          isClick ? "h-full" : "h-0"
        } bg-neutral-900 fixed inset-0 overflow-hidden transition-all duration-300 ease-in-out`}
      >
        <div className="flex justify-between p-20">
          <div className="p-20 w-1/2 text-3xl space-y-5">
            <p
              onMouseEnter={() => setActiveLink("home")}
              onMouseLeave={() => setActiveLink(null)}
              className="cursor-pointer"
            >
              Home
            </p>
            <p
              onMouseEnter={() => setActiveLink("project")}
              onMouseLeave={() => setActiveLink(null)}
              className="cursor-pointer"
            >
              Project
            </p>
            <p
              onMouseEnter={() => setActiveLink("about")}
              onMouseLeave={() => setActiveLink(null)}
              className="cursor-pointer"
            >
              About
            </p>
          </div>
          <div className="imgs-wrapper flex flex-wrap gap-10">
            <img
              className="h-72 w-96 object-cover"
              data-id="home-1"
              src={img1}
              alt=""
            />
            <img
              className="h-72 w-96 object-cover"
              data-id="project-1"
              src={img2}
              alt=""
            />
            <img
              className="h-72 w-96 object-cover"
              data-id="project-2"
              src={img3}
              alt=""
            />
            <img
              className="h-72 w-96 object-cover -translate-y-60"
              data-id="about-1"
              src={img4}
              alt=""
            />
            <img
              className="h-72 w-96 object-cover -translate-y-60"
              data-id="about-2"
              src={img5}
              alt=""
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
