import React, { useState } from "react";
// import Img from "../../img/faq.png";
import { TbPlus, TbMinus } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";

function Faq() {
    const Faq = [
        {
            id: 1,
            title: "What services does NMS provide?",
            answer:
                "We offer complete bike servicing, repairs, and genuine spare parts for all major bike models, along with pickup & drop facilities.",
        },
        {
            id: 2,
            title: "Where are your branches located?",
            answer:
                "We have two branches — one in Ambasamudram and another in Tirunelveli, serving riders across the region.",
        },
        {
            id: 3,
            title: "Do you use genuine spare parts?",
            answer:
                "Yes! At NMS, we only use authentic and performance-tested spare parts to ensure durability, safety, and top performance.",
        },
        {
            id: 4,
            title: "How long does a typical bike service take?",
            answer:
                "Most routine services are completed within 24 hours, while major repairs may take a little longer depending on the condition.",
        },
        {
            id: 5,
            title: "Do you offer pickup and drop services?",
            answer:
                "Yes, we provide a hassle-free pickup and doorstep delivery option so customers can enjoy a smooth, convenient experience.",
        },
    ];

    const [selected, setSelected] = useState(null);

    return (
        <section className="w-[100%] flex flex-col gap-10 lg:py-20 py-10">
            <div className="flex flex-col md:flex-row lg:flex-row justify-between items-center !my-10 !mx-10 " >

                {/* Left Image */}
                {/* <div className=" w-full flex justify-center items-center !mb-20 md:mb-0">
                    <img src={Img} alt="" />
                </div> */}

                {/* Right Content */}
                <div className=" w-full flex flex-col justify-center lg:!pl-10 md:!pl-10  ">
                   
                    <p className="md:text-[40px] text-[20px] font-bold lg:text-[40px] text-[#010066] text-center md:!pb-5 sm:!pb-2">
                        Frequently Asked Questions
                    </p>

                    {/* FAQ List */}
                    <div className="lg:w-[100%] md:w-[80%] w-full flex flex-col  !gap-5 !py-10">
                        {Faq?.map((item) => {
                            const isSelected = selected?.id === item?.id;

                            return (
                                <div key={item.id} className="shadow-lg rounded">
                                    {/* Title Row */}
                                    <div
                                        className={`flex !p-3 justify-between items-center rounded-t-[5px] cursor-pointer transition-all duration-300 ${isSelected
                                            ? "bg-gradient-to-r from-[#2C48A2] to-[#4773FF]"
                                            : "bg-white"
                                            }`}
                                        onClick={() => {
                                            setSelected(isSelected ? null : item);
                                        }}
                                    >
                                        <h2
                                            className={`lg:text-[20px] md:text-[18px] sm:text-[16px] text-[14px] font-semibold w-full font-poppins capitalize ${isSelected ? "text-white" : "text-[#2C48A2]"
                                                }`}
                                        >
                                            {item?.title}
                                        </h2>
                                        {isSelected ? (
                                            <TbMinus
                                                size={25}
                                                color={isSelected ? "#fff" : "#AF4BFF"}
                                            />
                                        ) : (
                                            <TbPlus size={25} color="#2C48A2" />
                                        )}
                                    </div>

                                    {/* Answer */}
                                    <AnimatePresence initial={false}>
                                        {isSelected && (
                                            <motion.div
                                                key="faq"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                                className="overflow-hidden bg-white rounded-b-[50px] border-t border-gray-200"
                                            >
                                                <div className="!p-5">
                                                    <p className="lg:text-[16px] md:text-[16px] sm:text-[14px] text-[12px] text-[#828282] font-nunito">
                                                        {item?.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>


                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Faq;