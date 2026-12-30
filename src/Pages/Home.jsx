
import Autoplay from "embla-carousel-autoplay";
import FeaturedHackathons from "../components/FeaturedHackathons";
import TrustedSection from "../components/TrustedSection";
import { useNavigate } from "react-router-dom";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// ================= HERO CAROUSEL DATA =================

const slides = [
  {
    title: "Coding Contests",
    image: "/videos/hackathons.mp4",
    type: "video",
    path: "/hackathons",
  },
  {
    title: "Coding Contests",
    image: "/videos/contests.mp4",
    type: "video",
    path: "/contests",
  },
  {
    title: "Workshops",
    image: "/videos/workshops.mp4",
    type: "video",
    path: "/workshops",
  },
];

// ================= MY ACTIVITY DATA =================

const activities = [
  {
    title: "Hackathons",
    description: "Explore innovative hackathons and build projects.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600",
    path: "/explore?category=Hackathon",
  },
  {
    title: "Coding Contests",
    description: "Participate in coding competitions.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    path: "/contests",
  },
  {
    title: "Free Courses",
    description: "Discover free courses and learning resources.",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600",
    path: "/courses",
  },
  {
    title: "Workshops",
    description: "Improve your skills through practical workshops.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600",
    path: "/explore?category=Workshop",
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-10">

      {/* ================= HERO CAROUSEL ================= */}

      <Carousel
        opts={{ loop: true, align: "start" }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.title}>
              
              {/* Entire poster is clickable */}
              <button
                type="button"
                onClick={() => navigate(slide.path)}
                aria-label={`Explore ${slide.title}`}
                className="relative block min-h-[300px] w-full cursor-pointer overflow-hidden rounded-3xl bg-slate-950 text-left sm:min-h-[340px] lg:min-h-[420px]"
              >

                {/* Background Image / Video */}

                {slide.type === "video" ? (
                  <video
                    src={slide.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                {/* Dark Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-transparent" />

                {/* No additional button or text overlay */}
                
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Carousel Navigation */}
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>

      {/* ================= FEATURED HACKATHONS ================= */}

      <FeaturedHackathons />

      {/* ================= TRUSTED COMPANIES ================= */}

      <TrustedSection />

      {/* ================= MY ACTIVITY ================= */}

      <section className="py-12">

        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Your Journey Starts Here
          </p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            My Activity
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Explore opportunities and take the next step in your tech journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {activities.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => navigate(item.path)}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Explore
                </div>
              </div>

            </button>
          ))}

        </div>
      </section>

    </main>
  );
}

export default Home;
