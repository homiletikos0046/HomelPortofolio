"use client";

import Image from "next/image";
import ProfileCard from "./component/ProfileCard/ProfileCard";
import RotatingText from "./component/RotatingText/RotatingText";
import GradientText from "./component/GradientText/GradientText";
import BlurText from "./component/BlurText/BlurText";
import AnimatedContent from "./component/AnimatedContent/AnimatedContent";
import Particles from "./component/Particles/Particles";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black">
      {/* Particles Background */}
      <div className="absolute top-0 bottom-0 left-0 right-0 w-full h-full inset-0 -z-1">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Main Content */}
      <div className="w-full min-h-screen px-4 sm:px-6 lg:px-4 xl:px-6 2xl:px-8">
        <div className="max-w-none lg:max-w-7xl xl:max-w-full 2xl:max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen gap-8 lg:gap-4 xl:gap-8 2xl:gap-12">
            {/* Left Section: Description and Text Animations */}
            <div className="flex items-center justify-center lg:justify-start order-2 lg:order-1 lg:pl-8 xl:pl-12 2xl:pl-16">
              <AnimatedContent
                distance={150}
                direction="horizontal"
                reverse={false}
                duration={1.2}
                ease="bounce.out"
                initialOpacity={0.2}
                animateOpacity
                scale={1.1}
                threshold={0.2}
                delay={0.3}
              >
                <div className="flex flex-col gap-6 lg:gap-8 items-center lg:items-start w-full max-w-2xl lg:max-w-none xl:max-w-2xl px-4 sm:px-6 lg:px-0 text-center lg:text-left">
                  {/* RotatingText Section */}
                  <div className="flex flex-col sm:flex-row lg:flex-row items-center lg:items-center gap-3 lg:gap-4">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl text-white font-bold whitespace-nowrap">
                      Beginner
                    </h1>
                    <RotatingText
                      texts={[
                        "Web Programming",
                        "Web Design",
                        "Videographer",
                        "Design Graphic",
                      ]}
                      mainClassName="px-3 sm:px-4 lg:px-4 bg-[#5FC9F3] text-black overflow-hidden py-1.5 sm:py-2 lg:py-2 justify-center rounded-lg text-lg sm:text-xl md:text-2xl lg:text-xl xl:text-2xl font-bold inline-flex whitespace-nowrap"
                      staggerFrom="last"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-120%" }}
                      staggerDuration={0.025}
                      splitLevelClassName="overflow-hidden pb-1 sm:pb-1.5 lg:pb-1"
                      transition={{
                        type: "spring",
                        damping: 30,
                        stiffness: 400,
                      }}
                      rotationInterval={2000}
                    />
                  </div>

                  {/* GradientText Name */}
                  <GradientText
                    colors={[
                      "#5FC9F3",
                      "#2E79BA",
                      "#40ffaa",
                      "#4079ff",
                      "#40ffaa",
                    ]}
                    animationSpeed={3}
                    showBorder={false}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-semibold self-center lg:self-start text-center lg:text-left !mx-0 !justify-center lg:!justify-start leading-tight"
                  >
                    Gilbert J H Tupamahu
                  </GradientText>

                  {/* BlurText Description */}
                  <BlurText
                    text="Hi, I'm an Informatics student from the University Kristen Indonesia Maluku. I'm passionate about web design, web development, web programming, video and photo editing. I enjoy building websites that are visually appealing, functional, and secure."
                    delay={65}
                    animateBy="words"
                    direction="top"
                    className="text-base sm:text-lg lg:text-base xl:text-lg text-white leading-relaxed text-center lg:text-left max-w-full lg:max-w-xl xl:max-w-2xl"
                  />
                </div>
              </AnimatedContent>
            </div>

            {/* Right Section: ProfileCard */}
            <div className="flex items-center justify-center lg:order-2 pt-8 lg:pt-0 lg:pr-8 xl:pr-12 2xl:pr-16">
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-sm xl:max-w-md 2xl:max-w-lg">
                {/* Background Enhancement for ProfileCard */}
                <div>
                  <ProfileCard
                    name="HomelPablo"
                    title="Student"
                    handle="homeltuph"
                    status="I belong to Jesus"
                    contactText="Contact Me"
                    avatarUrl="/assets/profilecard/avatar.png"
                    showUserInfo={true}
                    enableTilt={true}
                    onContactClick={() =>
                      (window.location.href = "https://instagram.com/homeltuph")
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
