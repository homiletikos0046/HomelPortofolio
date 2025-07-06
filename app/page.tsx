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

      {/* Konten utama */}
      <div className="container mx-auto h-screen">
        <div className="grid grid-cols-12 h-screen">
          {/* Kiri: Deskripsi dan animasi teks */}
          <div className="col-span-6 flex items-center">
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
              <div className="flex flex-col gap-4 items-start max-w-2xl px-6 ml-20">
                {/* RotatingText */}
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl text-white font-bold">Beginner</h1>
                  <RotatingText
                    texts={[
                      "Web Programing",
                      "Web Design",
                      "Cybersecurity",
                      "Linux",
                    ]}
                    mainClassName="px-2 sm:px-2 md:px-3 bg-[#5FC9F3] text-black overflow-hidden py-0.5 sm:py-1 justify-center rounded-lg text-2xl font-bold inline-flex"
                    staggerFrom="last"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                    transition={{
                      type: "spring",
                      damping: 30,
                      stiffness: 400,
                    }}
                    rotationInterval={2000}
                  />
                </div>

                {/* GradientText */}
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
                  className="text-5xl font-semibold self-start text-left !mx-0 !justify-start"
                >
                  Gilbert J H Tupamahu
                </GradientText>

                {/* BlurText */}
                <BlurText
                  text="Hi, I’m an Informatics student from the University of Computer Science. I’m passionate about web design, web development, web programming, and cybersecurity. I enjoy building websites that are visually appealing, functional, and secure."
                  delay={65}
                  animateBy="words"
                  direction="top"
                  className="text-lg text-white leading-relaxed"
                />
              </div>
            </AnimatedContent>
          </div>

          {/* Kanan: ProfileCard */}
          <div className="col-span-6 flex items-center justify-center relative z-10">
            <ProfileCard
              name="HomelPablo"
              title="Maha Student"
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
  );
}
