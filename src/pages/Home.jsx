import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io5";
import { TbBrandLeetcode } from "react-icons/tb";
import milkImage from "../assets/milk.png";
import ChessPattern from "../patterns/ChessPattern";
import DotGrid from "../patterns/DotGrid";
import Rings from "../patterns/Rings";
import PaperBackground from "../patterns/PaperBackground";

// Portfolio Data
const portfolio = {
  name: "SANJAY D",
  age: 21,
  domain: "MERN Developer",

  summary: (
    <>
      Results-driven{" "}
      <strong className="font-bold text-[#2A2522]">
        MERN Developer
      </strong>{" "}
      with hands-on experience building full-stack web applications using{" "}
      <strong className="font-semibold text-[#2A2522]">
        React.js, Node.js, MongoDB, and Express.js
      </strong>
      . Skilled in{" "}
      <strong className="font-semibold text-[#2A2522]">
        JWT authentication, REST APIs
      </strong>
      , and cloud integrations (
      <strong className="font-semibold text-[#2A2522]">
        AWS S3, Cloudinary
      </strong>
      ). Passionate about building secure, scalable web solutions.
    </>
  ),

  location: "OMR, Chennai",
  phone: "+91 9342000437",
  email: "josephofficial.sanjay@gmail.com",

  cvLink:
    "https://personaldbapi.josan.tech/public/38bb30200b66f3a90a99e8cdefd189f7",

  social: [
    {
      id: 1,
      name: "GitHub",
      link: "https://github.com/sanjaydeveloper-001",
      icon: "IoLogoGithub",
    },
    {
      id: 2,
      name: "LinkedIn",
      link: "https://linkedin.com/in/josanweb",
      icon: "IoLogoLinkedin",
    },
    {
      id: 3,
      name: "LeetCode",
      link: "https://leetcode.com/u/sanjaydeveloper-001",
      icon: "TbBrandLeetcode",
    },
  ],
};

const icons = {
  IoLogoGithub,
  IoLogoLinkedin,
  TbBrandLeetcode,
};

export default function Home() {
  const data = portfolio;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

      {/* Wrinkled paper background */}
      <PaperBackground />

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

        .font-display {
          font-family: 'Fraunces', serif;
        }

        .font-body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      {/* Main Portfolio Card */}
      <div
        className="font-body relative w-[90%] h-[70vh] rounded-2xl bg-[#E0E0E0] border border-white
          shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_12px_rgba(0,0,0,0.08),0_18px_32px_rgba(0,0,0,0.10),0_36px_64px_rgba(0,0,0,0.10),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-4px_8px_rgba(0,0,0,0.05)]
          transition-all duration-300 ease-out hover:-translate-y-1
          overflow-visible"
      >

        {/* Background patterns (clipped to the card, behind everything) */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-0">
          <ChessPattern className="hidden md:block absolute right-[-4%] bottom-[-12%] h-[110%] w-auto" />
          <DotGrid className="absolute left-0 top-0 w-64 h-64" />
          <Rings className="absolute -left-24 -bottom-24 w-80 h-80" />
        </div>

        {/* Text Content */}
        <div className="relative z-20 h-full w-full md:w-[55%] p-8 md:p-14 flex flex-col justify-center gap-4">

          <p className="text-xs tracking-[0.3em] uppercase text-[#8A7B6C] font-semibold">
            Hello, I'm
          </p>

          <h1 className="font-display text-5xl md:text-7xl font-semibold text-[#2A2522] leading-[1.05] tracking-tight">
            {data.name}
          </h1>

          <h2 className="font-display italic text-xl md:text-2xl text-[#A0693E]">
            {data.domain}
          </h2>

          {/* Description with Highlighted Skills */}
          <p className="text-[#5C534B] leading-relaxed max-w-xl text-[15px]">
            {data.summary}
          </p>

          {/* Contact Details */}
          <div className="text-sm text-[#6B6158] flex flex-col gap-1">

            <span>{data.location}</span>

            <a
              href={`mailto:${data.email}`}
              className="hover:text-[#A0693E] transition-colors"
            >
              {data.email}
            </a>

            <a
              href={`tel:${data.phone}`}
              className="hover:text-[#A0693E] transition-colors"
            >
              {data.phone}
            </a>

          </div>

          {/* Buttons and Social Links */}
          <div className="flex items-center gap-4 mt-1">

            {/* Download CV */}
            <a
              href={data.cvLink}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 rounded-xl bg-[#2A2522] text-[#F5EFE6] text-sm font-medium tracking-wide
                shadow-[0_8px_18px_rgba(42,37,34,0.30)] hover:bg-[#A0693E] hover:-translate-y-0.5 transition-all"
            >
              Download CV
            </a>

            {/* Social Icons */}
            <div className="flex gap-3">

              {data.social.map((s) => {
                const Icon = icons[s.icon];

                return (
                  <a
                    key={s.id}
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="w-10 h-10 rounded-full bg-[#F4F1EC] flex items-center justify-center text-[#2A2522]
                      shadow-[0_3px_8px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,1)]
                      hover:text-[#A0693E] hover:-translate-y-0.5 transition-all"
                  >
                    {Icon ? <Icon size={20} /> : s.name[0]}
                  </a>
                );
              })}

            </div>
          </div>
        </div>

        {/* Profile Image */}
        <img
          src={milkImage}
          alt={data.name}
          className="hidden md:block absolute right-0 bottom-0 h-[85vh] w-auto object-contain z-10"
        />

      </div>
    </div>
  );
}