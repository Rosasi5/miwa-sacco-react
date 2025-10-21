"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Handshake } from "lucide-react"

export function HeroSection() {
  const images = [
    "/images/members.jpg",
    "/images/tractor1.jpg",
    "/images/tractor2.jpg",
    "/images/sugarsacks.jpg",
  ]
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [images.length])

  const handleLearnMore = () => {
    const missionSection = document.querySelector("#mission")
    if (missionSection) {
      missionSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" 
    className="relative min-h-screen bg-[#d8ede0] flex flex-col items-center justify-start pt-20 overflow-hidden"
      style={{
        backgroundImage: "url('/images/tractor1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
          

      {/* Main content */}

      <div className="relative z-5 text-center mt-4 px-5">
        <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-bold text-[#35cb1f]">
          Miwa Farmers Savings and Credit Co-operative Society
        </h1>
      </div>
      
      <div className="flex flex-col lg:flex-row items-center justify-center w-full mt-10 px-6 text-center lg:text-left">

        
        {/* Mission & Vision */}
        <div className="relative z-10 max-w-md mb-8 lg:mb-0 lg:mr-12">
          <h2 className="text-2xl font-semibold text-[#2f8123] mb-2">Mission</h2>
          <p className="text-[#d2d9dc] mb-4 text-sm sm:text-base leading-relaxed">
            To be the leading and most reliable farmers’ savings and credit co-operative society.
          </p>
          <h2 className="text-2xl font-semibold text-[#2f8123] mb-2">Vision</h2>
          <p className="text-[#d2d9dc] text-sm sm:text-base leading-relaxed">
            To be the leading and most reliable farmers’ savings and credit co-operative society, empowering sugarcane farmers to achieve financial independence and sustainable livelihoods.
          </p>
        </div>

        {/* Pentagon image slideshow */}

        <div className="relative z-10 flex-shrink-0">
          {/* Outer border wrapper */}
          <div className="clip-pentagon border-wrapper w-[23rem] sm:w-[29rem] md:w-[35rem] h-[13rem] sm:h-[29rem] md:h-[25rem] bg-[#2f8123] flex items-center justify-center">

            <div className="w-[22rem] sm:w-[28rem] md:w-[34rem] h-[12rem] sm:h-[28rem] md:h-[24rem] clip-pentagon overflow-hidden shadow-lg">

              {images.map((img, index) => (
                <motion.img
                  key={index}
                  src={img}
                  alt={`Slide ${index}`}
                  className="absolute w-full h-full object-cover"
                  animate={{ opacity: index === current ? 1 : 0 }}
                  transition={{ duration: 1 }}
                />
              ))}
            </div>
          </div>
        </div>
        
      </div>

      {/* Blur overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Title section */}
      <div className="relative z-10 text-center mt-4 px-4 flex gap-4">
        <div className="flex-shrink-0">
          <Handshake className="h-6 w-6 text-[#1dff1b] mt-1" />
        </div>
  
        <p className="italic text-white mb-6 text-sm sm:text-base md:text-lg">
          Growing a sustainable future, one harvest at a time
        </p>
        {/* <Button
          size="lg"
          onClick={handleLearnMore}
          className="bg-[#084c2e] text-white hover:bg-[#0b633e] flex items-center mx-auto lg:mx-0"
        >
          Learn More
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button> */}
      </div>

      {/* <style jsx>{`
        .clip-pentagon {
          clip-path: polygon(60% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
        }
      `}</style> */}
    </section>
  )
}
