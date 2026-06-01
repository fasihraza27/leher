import { color } from "framer-motion";
import React from "react";

const AboutUsPage: React.FC = () => {
  return (
    <div className="bg-[#f5f5dc]">
      {/* Hero Section */}
      <section className="py-24 sm:py-32 relative">
        <div className="absolute inset-0">
          <img
            src="https://framerusercontent.com/images/V7U4PbknwuT9HDQHUWFTCTTo.png?scale-down-to=2048"
            alt="Drone over a farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" /> {/* overlay */}
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white">
            Pioneering the Future of Pakistan Agriculture
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white">
            We are a team of innovators, agricultural experts, and technology
            enthusiasts dedicated to empowering the heart of Pakistan - our
            farmers.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://framerusercontent.com/images/Rqw88rpRiKlX8A6Q3CFFNFtcFuA.jpg?scale-down-to=1024"
              alt="Vision"
              className="rounded-2xl shadow-lg w-full h-80 object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-leher-dark">Our Vision</h2>
            <p className="mt-4 text-lg text-slate-700">
              Empowering Pakistani agriculture by transforming the lives of
              farmers through innovative drone services and fostering a
              sustainable ecosystem for growth and prosperity.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center mt-20">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-leher-dark">
              Our Sustainability
            </h2>
            <p className="mt-4 text-lg text-slate-700">
              Leher’s drone spraying services promote sustainable farming by
              reducing pesticide and water usage significantly. This
              eco-friendly approach enhances crop health while protecting
              biodiversity and supporting rural prosperity.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="https://framerusercontent.com/images/wI7PxaJLJR2RPkNGmjW5e3kUJPw.png?scale-down-to=1024"
              alt="Sustainability"
              className="rounded-2xl shadow-lg w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>
          {/* Team Section */}
<section 
  className="py-12 md:py-18 bg-leher-green">
  <div className="container mx-auto px-4 sm:px-7 lg:px-10 text-center">


    <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
      Meet Our Team
    </h2>


    <p className="text-white md:text-lg  max-w-2xl mx-auto text-center mb-12">
 <span className="font-semibold text-white">
    “The Innovators Behind Precision Farming”
  </span>
  <br />
       Bringing together passion and expertise to revolutionize agriculture with cutting-edge drone technology.
</p>

    <div className="grid gap-12 md:grid-cols-3">
      {/* Member 1 */}
      <div className="flex flex-col items-center text-center">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white">
          <img
            src="/SAIF.jpg"
            alt="Saif Ali abro"
            className="w-full  object-cover"
          />
        </div>
        <h3 className="mt-4 font-bold text-lg text-white">Saif Ali abro</h3>
        <p className="text-white text-sm opacity-80">Founder & CEO</p>
      </div>

      {/* Member 2 */}
      <div className="flex flex-col items-center text-center">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white">
          <img
            src="/khoshar.jpg"
            alt="Khoshar Siddiqui"
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="mt-4 font-bold text-lg text-white">Koshar Siddiqui</h3>
        <p className="text-white text-sm opacity-80">CTO</p>
      </div>

      {/* Member 3 */}
      <div className="flex flex-col items-center text-center">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white">
          <img
            src="/bpWaay.jpg"
            alt="Fatima Noor"
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="mt-4 font-bold text-lg text-white">Fasih Raza</h3>
        <p className="text-white text-sm opacity-80">Operations Head</p>
      </div>
    </div>
  </div>
</section>

      {/* Journey Timeline Section */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-leher-dark mb-16">
            Let's walk through Our Journey
          </h2>
          <div className="flex justify-center">
            <div className="relative border-l-4 border-leher-green max-w-4xl w-full">
              <TimelineItem
                year="Present"
                subtitle="Breaking New Grounds"
                text="We continue to innovate, bringing fresh ideas and solutions to meet the dynamic needs of our community. Our latest project has set new standards, reflecting our dedication to growth and excellence."
                img="https://framerusercontent.com/images/qeoaswDhkGG9oGwcMKYqh40gAs.png?scale-down-to=512"
              />
              <TimelineItem
                year="2024"
                subtitle="Expanding Horizons"
                text="This year was transformative as we ventured into new markets, partnered with industry leaders, and expanded our vision. With a stronger team and our first funding round secured, we proudly served 6,500+ acres and empowered 810+ farmers."
                img="https://framerusercontent.com/images/G2DXTZ8SaaXdqKUqTRlsJLmGhIg.jpeg?scale-down-to=512"
              />
              <TimelineItem
                year="2023"
                subtitle="Achieving Milestones"
                text="This year, we launched solar pump installations across 5 districts in Punjab, facilitating 9,500+ pumps and venturing into carbon project development."
                img="https://framerusercontent.com/images/lZHlGuvCogxXUJRJJKNK4kbV5w.png"
              />
              <TimelineItem
                year="2022"
                subtitle="Humble Beginnings"
                text="Leher was founded in 2022 with the goal of empowering farmers with sustainable agricultural practices. We started small, but quickly grew as more and more farmers recognised the benefits of our services."
                img="https://framerusercontent.com/images/Bu31hmnrTcg6nIe2c6rL1DjvmU.png?scale-down-to=512"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

/* ---------------- TIMELINE ITEM ---------------- */
const TimelineItem: React.FC<{
  year: string;
  subtitle: string;
  text: string;
  img: string;
}> = ({ year, subtitle, text, img }) => (
  <div className="mb-16 grid md:grid-cols-2 gap-8 pl-8 relative">
    <div>
      <div className="absolute -left-[14px] top-2 w-6 h-6 rounded-full bg-leher-green"></div>
      <h3 className="text-xl font-bold text-leher-dark">{year}</h3>
      <p className="text-sm font-semibold text-leher-dark mt-1">{subtitle}</p>
      <p className="mt-2 text-slate-700">{text}</p>
    </div>
    <div className="flex justify-center md:justify-start">
      <img
        src={img}
        alt={year}
        className="rounded-lg w-64 h-48 object-cover shadow"
      />
    </div>
  </div>
);

/* ---------------- TEAM MEMBER ---------------- */
const TeamMember: React.FC<{ img: string; name: string; role: string }> = ({
  img,
  name,
  role,
}) => (
  <div className="flex flex-col items-center text-center">
    {/* Wrapper to fix image crop */}
    <div className="w-40 h-40 rounded-full overflow-hidden bg-white shadow-lg mb-4">
      <img
        src={img}
        alt={name}
        className="w-full h-full object-contain" 
      />
    </div>
    <h3 className="text-xl font-bold text-white">{name}</h3>
    <p className="text-gray-100">{role}</p>
  </div>
);

export default AboutUsPage;
