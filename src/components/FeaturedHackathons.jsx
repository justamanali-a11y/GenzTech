
import Autoplay from "embla-carousel-autoplay";
import { CalendarDays, Trophy, ArrowRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Hackathon data
const hackathons = [
  {
    id: 1,
    name: "CodeSprint 2027",
    organizer: "GenzTech Community",
    mode: "Online",
    deadline: "15 Jan 2027",
    prize: "₹50,000",
    category: "Web Development",
    image: "https://d8it4huxumps7.cloudfront.net/uploads/images/custom_featured/fullbanner/6b1fba6b782db_featured_homepage_banner_image_website_2.png?d=451x676",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    name: "InnovateX Hackathon",
    organizer: "Tech Innovation Club",
    mode: "Offline",
    deadline: "20 Jan 2027",
    prize: "₹75,000",
    category: "Innovation",
    image: "https://d8it4huxumps7.cloudfront.net/uploads/images/opportunity/fullbanner/6b2bc05733cf7_india-ai-fest-2027-ai-hackathon.jpg?d=451x676",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 3,
    name: "Build for Bharat",
    organizer: "Developer Community",
    mode: "Online",
    deadline: "25 Jan 2027",
    prize: "₹1,00,000",
    category: "Social Impact",
    image: "https://d8it4huxumps7.cloudfront.net/uploads/images/opportunity/fullbanner/6b112f46cfba2_ey-techathon-70.jpg?d=451x676",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 4,
    name: "Smart India Hackathon",
    organizer: "Developer Community",
    mode: "Online",
    deadline: "1 Jan 2027",
    prize: "₹1,00,000",
    category: "Social Impact",
    image: "https://d8it4huxumps7.cloudfront.net/uploads/images/opportunity/fullbanner/6b16ad2fcf234_featured_banner_448_x_676_pix_v3-02.jpg?d=451x676",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 5,
    name: "Build with Codex",
    organizer: "Developer Community",
    mode: "Online",
    deadline: "29 Jan 2027",
    prize: "₹1,00,000",
    category: "Social Impact",
    image: "https://d8it4huxumps7.cloudfront.net/uploads/images/opportunity/fullbanner/6b0eb27572a5f_student-ai-bootcamp-sponsored-by-aws.jpg?d=451x676",
    color: "bg-green-100 text-green-700",
  },
];

function FeaturedHackathons() {
  return (
    <section className="py-12">

      {/* Section Header */}
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          Discover Opportunities
        </p>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Featured Hackathons
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Explore exciting hackathons and turn your ideas into reality.
        </p>
      </div>

      {/* Featured Hackathons Carousel */}
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent className="-ml-5">

          {/* Display Each Hackathon Card */}
          {hackathons.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-full pl-5 sm:basis-1/2 lg:basis-[38%] xl:basis-[32%]"
            >

              {/* Hackathon Card */}
              <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

                {/* Hackathon Poster Image */}
                <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-gray-100">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    // Placeholder if image URL is missing
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                      Add Hackathon Image
                    </div>
                  )}

                </div>

                {/* Card Details */}
                <div className="px-2 pb-2 pt-4">

                  {/* Category and Mode Badges */}
                  <div className="mb-4 flex flex-wrap items-center gap-2">

                    <span className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600">
                      {item.mode}
                    </span>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}>
                      {item.category}
                    </span>

                  </div>

                  {/* Hackathon Name */}
                  <h3 className="text-lg font-bold text-gray-900">
                    {item.name}
                  </h3>

                  {/* Organizer Name */}
                  <p className="mt-2 text-sm text-gray-500">
                    Organized by {item.organizer}
                  </p>

                  {/* Deadline and Prize Details */}
                  <div className="my-5 space-y-3 border-y border-gray-100 py-4">

                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <CalendarDays size={18} className="text-blue-600" />
                      Deadline: {item.deadline}
                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Trophy size={18} className="text-blue-600" />
                      Prize Pool: {item.prize}
                    </div>

                  </div>

                  {/* View Details Button */}
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                    View Details
                    <ArrowRight size={16} />
                  </button>

                </div>
              </div>

            </CarouselItem>
          ))}

        </CarouselContent>

        {/* Carousel Navigation Buttons */}
        <CarouselPrevious className="-left-3" />
        <CarouselNext className="-right-3" />

      </Carousel>
    </section>
  );
}

export default FeaturedHackathons;
