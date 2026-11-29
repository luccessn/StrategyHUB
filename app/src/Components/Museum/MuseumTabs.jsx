/* eslint-disable jsx-a11y/img-redundant-alt */
import { Tabs } from "./Tabs";
import { motion } from "framer-motion";
import React, { useEffect, useId, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useFetchData } from "../../Hooks/useFetchData";
import LaserFlow from "../UI/MuseumUI/LaserFlow";
import FadeContent from "../UI/Animations/FadeContent";
const tabs = [
  {
    name: "Ferrari",
    id: "ferrari",
    img: "https://loodibee.com/wp-content/uploads/Ferrari-Logo.png",

    // content: (
    //   <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-purple-700 to-violet-900">
    //     <p>Product Tab</p>
    //     <DummyContent />
    //   </div>
    // ),
  },
  {
    name: "Mercedes-Benz",
    id: "mercedes",
    img: "https://i.postimg.cc/W1xPFxs0/762977-1391492-800-777-713356-1290705-2592-2519-2001DIG410.png",
  },
  {
    name: "Porsche",
    id: "prsh",
    img: "https://i.postimg.cc/QxL47s7s/porshce.png",
  },
  {
    name: "Lotus",
    id: "lotus",
    img: "https://i.postimg.cc/6QTLS1Z0/lotus.png",
  },
  {
    name: "Ford",
    id: "ford",
    img: "https://cdn.prod.website-files.com/680e3da6a9db68aa77206061/6a3f68a9db39053fc9e2a75a_carBrand-ford.png",
  },
  {
    name: "BMW",
    id: "bmw",
    img: "https://i.postimg.cc/xCfkhXBJ/bmw.png",
  },
];
const MuseumTabs = () => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (tabs && tabs.length > 0) {
      setActive(tabs[0]);
    }
  }, [tabs]);
  const [data, error, isLoading] = useFetchData(
    "https://strategyhub.onrender.com/server/getcars",
  );
  const activeData = data?.filter((product) => product.brand === active.id);
  const [activeIMG, setActiveIMG] = useState(null);
  const cardRef = useRef(null);
  return (
    <div className="relative h-[1600px] overflow-hidden  -top-56  ">
      <div className="absolute top-0 left-0 w-full h-32 z-30 pointer-events-none bg-gradient-to-b from-[#000000] via-[#000000]/95 to-transparent" />{" "}
      <LaserFlow
        // className="!h-[450px]"
        surfaceRef={cardRef}
        beamPosition={0.9}
        color="#3847ff"
        intensity={1.8}
        flare={1.5}
        spread={1.5}
        spill={1}
        fog={0.2}
        dust={1.6}
        revealImage="/your-ui.png"
        revealRadius={220}
        revealOpacity={0.6}
        beamWidth={1.5}
        streaks={1.5}
        dots={1}
        pulse={1.5}
        speed={1.5}
        seed={3}
        mouseInteraction
        intro
      />
      <div
        style={{
          position: "absolute",
          left: "0%",
          right: "0%",
          top: "52%",
          bottom: "-24px",
          width: "100%",
          height: "100%",
        }}
      >
        <div className="m-1 flex flex-col gap-2 relative -top-64 ">
          <div className="">
            <Swiper
              rewind={true}
              slidesPerView="auto"
              spaceBetween={10}
              className="mySwiper"
            >
              {" "}
              {tabs.map((card) => (
                <SwiperSlide key={card.name} className="!w-[200px]">
                  <motion.div
                    layoutId={`card-${card.name}}`}
                    onClick={() => setActive(card)}
                    className={` p-1 cursor-target flex flex-col text-center bg-gray-500 text-2xl text-white  rounded-sm cursor-pointer transition ${
                      active?.name === card.name ? "" : ""
                    }`}
                  >
                    <h1 className="bg-gray-400 p-2">{card.name}</h1>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div
            ref={cardRef}
            className=" shadow-[0px_9px_30px_#7007d34d] w-full h-[750px] rounded-sm   bg-[#1d1d1d] text-white mt-0   "
          >
            {active && (
              <FadeContent
                key={active.name}
                effect="mist"
                duration={1.8}
                ease="power2.out"
                stagger={0.1}
                threshold={0.1}
              >
                <div className="flex flex-col gap-5 p-5">
                  <div className="flex flex-row p-2 items-center  justify-between">
                    <div className="flex flex-row gap-2 items-center">
                      <img className="w-28 h-28" src={active.img} alt="" />
                      <h1 className="text-4xl font-satosIT">{active.name}</h1>
                    </div>
                    <h1 className="text-3xl font-satosIT">
                      {activeData.length} cars
                    </h1>
                  </div>
                  <div className=" w-full grid grid-cols-4 gap-3">
                    {activeData.map((item, index) => (
                      <div
                        className=" w-[350px] h-[200px] transition-all duration-500  text-white hover:text-red-600"
                        onMouseEnter={() => setActiveIMG(item._id)}
                        onMouseLeave={() => setActiveIMG(null)}
                      >
                        <motion.div
                          initial={{ opacity: 0.1, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.6, ease: "linear" }}
                          viewport={{ once: false, amount: 0.45 }}
                        >
                          <div className="h-[150px] flex items-center justify-center cursor-target duration-500 bg-[#2c2c2c]">
                            <img
                              src={item.img}
                              alt={item.title}
                              className={`h-3/4 max-w-full object-contain transition-transform duration-500 ${
                                activeIMG === item._id
                                  ? "scale-110"
                                  : "scale-100"
                              }`}
                            />
                          </div>
                        </motion.div>
                        <div className="h-20  ">
                          <h2 className="text-[18px] clg:text-[15px] xl:text-[18px] font-array font-semibold uppercase line-clamp-2">
                            {item.title}
                          </h2>
                        </div>
                      </div>
                      // </div>
                    ))}
                  </div>
                </div>
              </FadeContent>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MuseumTabs;
