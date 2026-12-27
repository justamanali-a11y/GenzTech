
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Company data
const companies = [
  {
    id: 1,
    name: "Amazon",
    logo: "https://m.media-amazon.com/images/G/56/social_share/amazon_logo._CB579561563_.png",
  },
  {
    id: 2,
    name: "Google",
    logo: "https://www.google.com/logos/doodles/2015/googles-new-logo-5078286822539264.3-hp2x.gif",
  },
  {
    id: 3,
    name: "PW",
    logo: "https://thumbs.dreamstime.com/b/simple-clean-crisp-creative-pw-logo-icon-design-vector-format-170820763.jpg",
  },
  {
    id: 4,
    name: "Zoho",
    logo: "https://tse4.mm.bing.net/th/id/OIP.6eF9vIFIzu-eVMuWWp6BAwHaE8?r=0&pid=Api&h=220&P=0",
  },
  {
    id: 5,
    name: "jaipur national university",
    logo: "https://i.pinimg.com/originals/2c/06/d5/2c06d53983ee08766feb4b4582239c5b.jpg",
  },
  {
    id: 6,
    name: "IBM",
    logo: "https://www.ibm.com/content/dam/connectedassets-adobe-cms/worldwide-content/creative-assets/s-migr/ul/g/18/f9/ibm_logo_pos_blue60_rgb.png/_jcr_content/renditions/cq5dam.thumbnail.1280.1280.png",
  },
];

function TrustedSection() {
  return (
    <section className="py-12">

      {/* Section Header */}
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          Our Network
        </p>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Explore Top Companies
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Discover opportunities from leading companies and platforms.
        </p>
      </div>

      {/* Companies Carousel */}
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 1500,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">

          {/* Company Cards */}
          {companies.map((company) => (
            <CarouselItem
              key={company.id}
              className="basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
            >

              {/* Company Card */}
              <div className="flex h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">

                {/* Company Logo Image */}
                <div className="flex h-14 w-full items-center justify-center">
                  <img
                    src={company.logo}
                    alt={company.name}
                    loading="lazy"
                    className="max-h-10 max-w-[110px] object-contain transition duration-300 hover:scale-110"
                  />
                </div>

                {/* Company Name */}
                <h3 className="text-sm font-semibold text-gray-700">
                  {company.name}
                </h3>

              </div>

            </CarouselItem>
          ))}

        </CarouselContent>

        {/* Carousel Navigation */}
        <CarouselPrevious className="-left-3" />
        <CarouselNext className="-right-3" />

      </Carousel>
    </section>
  );
}

export default TrustedSection;
