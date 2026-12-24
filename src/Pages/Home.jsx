
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight, Sparkles } from "lucide-react";

const slides = [
  {
    tag: "HACKATHONS",
    title: "Build Something",
    highlight: "Extraordinary.",
    description:
      "Discover exciting hackathons, showcase your skills and turn your ideas into reality.",
    button: "Explore Hackathons",
    bg: "from-blue-600 to-indigo-700",
  },
  {
    tag: "CODING CONTESTS",
    title: "Challenge Your",
    highlight: "Coding Skills.",
    description:
      "Compete with talented developers and take your problem-solving skills to the next level.",
    button: "Explore Contests",
    bg: "from-violet-600 to-purple-700",
  },
  {
    tag: "TECH EVENTS",
    title: "Learn, Connect &",
    highlight: "Grow Together.",
    description:
      "Find workshops and technology events that help you grow your career.",
    button: "Explore Events",
    bg: "from-cyan-600 to-blue-700",
  },
];

function Home() {
  return (
  <section className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-10">
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 3500,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div
             className={`relative flex min-h-[300px] items-center overflow-hidden rounded-3xl bg-gradient-to-r ${slide.bg} px-6 py-10 text-white sm:min-h-[340px] sm:px-12 lg:min-h-[380px] lg:px-16`}
              >
                <div className="relative z-10 max-w-2xl">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium">
                    <Sparkles size={16} />
                    {slide.tag}
                  </div>

                  <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                    {slide.title}
                    <span className="block text-cyan-200">
                      {slide.highlight}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                    {slide.description}
                  </p>

                  <button className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">
                    {slide.button}
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10 sm:h-96 sm:w-96" />
                <div className="pointer-events-none absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </section>
  );
}

export default Home;
