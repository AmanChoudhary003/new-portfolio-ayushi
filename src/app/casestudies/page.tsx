import Image from "next/image";
import Link from "next/link";
const casestudies = [
  {
    name: "SyncTrip",
    subHeading: "Rethinking the way people travel together",
    imgSrc: "1.png",
    features: ["Product design", "UX research", "Branding"],
    url: "/synctrip",
  },

  {
    name: "Dot Visible",
    subHeading: "Making brands impossible to miss",
    imgSrc: "2.png",
    features: ["Brand identity", "UI/UX design", "Digital designS"],
    url: "/dotvisible",
  },

  {
    name: "Design application to God",
    subHeading: "Exploring the boundaries of human creativity",
    imgSrc: "3.png",
    features: ["Speculative UX", "Interaction design", "Concept development"],
    url: "/design-application-to-god",
  },
  {
    name: "Aashidesignz",
    subHeading: "A creative agency pitch deck",
    imgSrc: "4.png",
    features: [
      "Pitch deck design",
      "Brand storytelling",
      "Visual communication",
    ],
    url: "/aashidesignz",
  },
  {
    name: "Formie",
    subHeading: "Making forms feel less like forms",
    imgSrc: "5.png",
    features: ["Product design", "UX research", "Branding"],
    url: "/formie",
  },
];

const colors = ["#FBD8BE", "#DEC0DA", "#B49ECC"];

export default function CaseStudies() {
  return (
    <div className="min-h-screen pt-30 w-full relative">
      <div className="absolute inset-0 min-h-screen bg-contain bg-[url(/CaseStudy.svg)] opacity-20 z-0"></div>
      <div className="flex flex-wrap justify-center relative z-10">
        {casestudies.map((x, index) => {
          return (
            <Link key={index} href={`/casestudy/${x.url}`}>
              <div className="w-120 text-black bg-white p-2 pb-5 m-10 rounded-2xl shadow-[0px_3px_8px_rgba(0,0,0,0.24)]">
                <div className="w-full h-80 relative rounded-2xl overflow-hidden">
                  <Image
                    src={`/${x.imgSrc}`}
                    fill
                    sizes="40vw"
                    alt="casestudyImg"
                  />
                </div>
                <div className="text-center">
                  <p className="font-medium text-2xl mt-5 my-2">{x.name}</p>
                  <p className="">{x.subHeading}</p>
                  <div className=" mt-5 flex flex-wrap justify-center items-center gap-2">
                    {x.features.map((feature, featureIndex) => {
                      const bgColor =
                        colors[(index + featureIndex) % colors.length];

                      return (
                        <div
                          key={`${x.url}-${feature}`}
                          style={{ backgroundColor: bgColor }}
                          className="px-3 py-1 rounded-full text-xs font-medium text-neutral-900"
                        >
                          <p>{feature}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
