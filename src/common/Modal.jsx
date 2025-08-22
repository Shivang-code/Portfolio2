import React, { useRef } from "react";
import { LogOut } from "lucide-react";
import styles from "../sections/Projects/ProjectsStyles.module.css";
import Viberr from "../assets/assets/viberr.png";
import freshburger from "../assets/assets/fresh-burger.png";
import hipsster from "../assets/assets/hipsster.png";
import fitlift from "../assets/assets/fitlift.png";
import ProjectDetail from "./ProjectDetail";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

function Modal({ onClose }) {
  const modalRef = useRef();

  const closeModal = (e) => {
    if (modalRef.current == e.target) {
      onClose();
    }
  };

  return (
    <div
      ref={modalRef}
      onClick={closeModal}
      className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center px-4"
    >
                <button onClick={onClose} className="absolute top-4 right-4 text-white">
          <LogOut size={30} />
        </button>
      <div className="relative bg-indigo-600 rounded-xl w-[90%] max-w-2xl h-[500px] flex flex-col gap-5 items-center p-6">
        


        {/* Projects Section */}
        <section id="projects" className="w-full flex flex-col items-center ">
          <h1 className="text-white text-2xl font-bold mb-4">Projects</h1>

          {/* Swiper Slider */}
          <div className="w-full flex  items-center">
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2,spaceBetween:50 }, // 2 cards on small screens
                1024: { slidesPerView: 3,spaceBetween:60 }, // 3 cards on larger screens
              }}
              className="w-full"
            >
              {[Viberr, freshburger, hipsster, fitlift].map((src, index) => (
                <SwiperSlide key={index} className="flex  justify-center">
                  <ProjectDetail
                    src={src}
                    link="https://www.youtube.com/"
                    h3={["Viberr", "Fresh Burger", "Hipsster Glasses", "Fit Lift"][index]}
                    p={["Streaming App", "Hamburger Restaurant", "Glasses Shop", "Fitness App"][index]}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Modal;
