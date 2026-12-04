// ds-page-plan: docs/plans/pages/MontanaStays.md a2237e29dd6860b379ce0b4df6d70356c4a37aee868ee5a5e817518e644ca04e
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

export default function HomePage() {
  const stay1 = {
    name: "Rillway Cabin",
    description: "Entire cabin",
    dates: "Dec 12 - 17",
    nightlyPrice: 440,
    rating: 4.91,
    photo: imageUrl("rillway-cabin-exterior") ?? "",
    photoAlt: "Log cabin with a metal roof in a clearing surrounded by trees",
    href: "/listing/rillway-cabin",
  };
  const stay2 = {
    name: "Ninko Cabin",
    description: "Flathead National Forest",
    dates: "Dec 18 - 21",
    nightlyPrice: 125,
    rating: 4.82,
    photo: imageUrl("ninko-cabin") ?? "",
    photoAlt: "Wood-paneled kitchen inside Ninko Cabin",
  };
  const stay3 = {
    name: "Schnaus Cabin",
    description: "Flathead National Forest",
    dates: "Dec 21 - 24",
    nightlyPrice: 145,
    rating: 4.87,
    photo: imageUrl("schnaus-cabin") ?? "",
    photoAlt: "Schnaus Cabin in Montana",
  };
  const stay4 = {
    name: "Kenck Cabin",
    description: "Forest cabin",
    dates: "Dec 26 - 29",
    nightlyPrice: 120,
    rating: 4.85,
    photo: imageUrl("kenck-cabin") ?? "",
    photoAlt: "Kenck Cabin in Montana",
  };
  const stay5 = {
    name: "Garnet Mountain Lookout",
    description: "Gallatin Gateway, Montana",
    dates: "Availability varies",
    nightlyPrice: 65,
    rating: 4.61,
    photo: imageUrl("garnet-mountain-lookout") ?? "",
    photoAlt: "Garnet Mountain Lookout in Montana",
  };
  const stay6 = {
    name: "Mission Lookout",
    description: "Swan Lake, Montana",
    dates: "Availability varies",
    nightlyPrice: 45,
    rating: 4.83,
    photo: imageUrl("mission-lookout") ?? "",
    photoAlt: "Mission Lookout in Montana",
  };
  const stay7 = {
    name: "Big Creek Baldy Lookout",
    description: "Libby, Montana",
    dates: "Availability varies",
    nightlyPrice: 55,
    rating: 4.63,
    photo: imageUrl("big-creek-baldy-lookout") ?? "",
    photoAlt: "Big Creek Baldy Lookout in Montana",
  };
  const stay8 = {
    name: "Miller Cabin",
    description: "Townsend, Montana",
    dates: "Availability varies",
    nightlyPrice: 45,
    rating: 4.37,
    photo: imageUrl("miller-cabin") ?? "",
    photoAlt: "Miller Cabin in Montana",
  };
  const stay9 = {
    name: "Lake McDonald Lodge",
    description: "Lake McDonald",
    dates: "Dec 12 – 17",
    nightlyPrice: 285,
    rating: 4.93,
    photo: imageUrl("montana-lodge-1") ?? "",
    photoAlt: "Lake McDonald Lodge in Montana",
  };
  const stay10 = {
    name: "Many Glacier Lodge",
    description: "Swiftcurrent Lake",
    dates: "Dec 12 – 17",
    nightlyPrice: 310,
    rating: 4.95,
    photo: imageUrl("montana-lodge-2") ?? "",
    photoAlt: "Many Glacier Lodge in Montana",
  };
  const stay11 = {
    name: "Cedar Hall Lodge",
    description: "West Glacier",
    dates: "Dec 12 – 17",
    nightlyPrice: 218,
    rating: 4.87,
    photo: imageUrl("montana-lodge-3") ?? "",
    photoAlt: "Cedar Hall Lodge in Montana",
  };
  const stay12 = {
    name: "Ptarmigan Trail Lodge",
    description: "Glacier Valley",
    dates: "Dec 12 – 17",
    nightlyPrice: 244,
    rating: 4.9,
    photo: imageUrl("montana-lodge-4") ?? "",
    photoAlt: "Ptarmigan Trail Lodge in Montana",
  };
  return (<main className="page-Home"><section className="page-Home__header" data-section="header"><Navigation key="navigation" variant={"main"} showCompactSearch={false} homeHref={"/"}></Navigation></section><section className="page-Home__hero" data-section="hero"><img key="hero-photo" className="page-Home__hero-photo" src={imageUrl("montana-hero")} alt={"Montana landscape behind the home search"} /></section><section className="page-Home__welcome" data-section="welcome"><Text key="home-title" as={"h1"} variant={"title"}>{"Start your trip to Montana"}</Text></section><section className="page-Home__services" data-section="services"><img key="service-icon-0" className="page-Home__service-icon-0" src={imageUrl("kit-diamond")} alt={""} /><Text key="service-0" as={"span"} variant={"body-sm"}>{"All"}</Text><img key="service-icon-1" className="page-Home__service-icon-1" src={imageUrl("kit-house")} alt={""} /><Text key="service-1" as={"span"} variant={"body-sm"}>{"Homes"}</Text><img key="service-icon-2" className="page-Home__service-icon-2" src={imageUrl("kit-hotel")} alt={""} /><Text key="service-2" as={"span"} variant={"body-sm"}>{"Hotels"}</Text><img key="service-icon-3" className="page-Home__service-icon-3" src={imageUrl("kit-clock")} alt={""} /><Text key="service-3" as={"span"} variant={"body-sm"}>{"Experiences"}</Text><img key="service-icon-4" className="page-Home__service-icon-4" src={imageUrl("kit-tags")} alt={""} /><Text key="service-4" as={"span"} variant={"body-sm"}>{"Services"}</Text></section><section className="page-Home__search" data-section="search"><Navigation key="search-bar" variant={"expandedStays"}></Navigation></section><section className="page-Home__gallery-title" data-section="gallery-title"><Text key="home-gallery-title" as={"h2"} variant={"title"}>{"Stays in Montana"}</Text></section><section className="page-Home__gallery" data-section="gallery"><Card key="stay-1" listing={stay1}></Card><Card key="stay-2" listing={stay2}></Card><Card key="stay-3" listing={stay3}></Card><Card key="stay-4" listing={stay4}></Card><Card key="stay-5" listing={stay5}></Card><Card key="stay-6" listing={stay6}></Card><Card key="stay-7" listing={stay7}></Card><Card key="stay-8" listing={stay8}></Card><Card key="stay-9" listing={stay9}></Card><Card key="stay-10" listing={stay10}></Card><Card key="stay-11" listing={stay11}></Card><Card key="stay-12" listing={stay12}></Card></section><section className="page-Home__inspiration" data-section="inspiration"><Text key="inspire-title" as={"h2"} variant={"title"}>{"Inspiration for future getaways"}</Text></section><section className="page-Home__destinations" data-section="destinations"><Text key="city-0" as={"span"} variant={"body-sm"}>{"Whitefish"}</Text><Text key="lodging-0" as={"span"} variant={"body-sm"}>{"Cabin rentals"}</Text><Text key="city-1" as={"span"} variant={"body-sm"}>{"Missoula"}</Text><Text key="lodging-1" as={"span"} variant={"body-sm"}>{"Apartment rentals"}</Text><Text key="city-2" as={"span"} variant={"body-sm"}>{"Helena"}</Text><Text key="lodging-2" as={"span"} variant={"body-sm"}>{"Historic stays"}</Text><Text key="city-3" as={"span"} variant={"body-sm"}>{"West Glacier"}</Text><Text key="lodging-3" as={"span"} variant={"body-sm"}>{"Lodge rentals"}</Text><Text key="city-4" as={"span"} variant={"body-sm"}>{"Flathead Lake"}</Text><Text key="lodging-4" as={"span"} variant={"body-sm"}>{"Lakeside stays"}</Text><Text key="city-5" as={"span"} variant={"body-sm"}>{"Bigfork"}</Text><Text key="lodging-5" as={"span"} variant={"body-sm"}>{"Cottage rentals"}</Text><Text key="city-6" as={"span"} variant={"body-sm"}>{"Bozeman"}</Text><Text key="lodging-6" as={"span"} variant={"body-sm"}>{"Guest suites"}</Text><Text key="city-7" as={"span"} variant={"body-sm"}>{"Livingston"}</Text><Text key="lodging-7" as={"span"} variant={"body-sm"}>{"Riverside stays"}</Text><Text key="city-8" as={"span"} variant={"body-sm"}>{"Red Lodge"}</Text><Text key="lodging-8" as={"span"} variant={"body-sm"}>{"Mountain stays"}</Text><Text key="city-9" as={"span"} variant={"body-sm"}>{"Big Sky"}</Text><Text key="lodging-9" as={"span"} variant={"body-sm"}>{"Chalet rentals"}</Text><Text key="city-10" as={"span"} variant={"body-sm"}>{"Gardiner"}</Text><Text key="lodging-10" as={"span"} variant={"body-sm"}>{"Gateway stays"}</Text><Text key="city-11" as={"span"} variant={"body-sm"}>{"Townsend"}</Text><Text key="lodging-11" as={"span"} variant={"body-sm"}>{"Forest cabins"}</Text><Text key="city-12" as={"span"} variant={"body-sm"}>{"Kalispell"}</Text><Text key="lodging-12" as={"span"} variant={"body-sm"}>{"Vacation rentals"}</Text><Text key="city-13" as={"span"} variant={"body-sm"}>{"Seeley Lake"}</Text><Text key="lodging-13" as={"span"} variant={"body-sm"}>{"Lakeside cabins"}</Text><Text key="city-14" as={"span"} variant={"body-sm"}>{"Columbia Falls"}</Text><Text key="lodging-14" as={"span"} variant={"body-sm"}>{"Family stays"}</Text><Text key="city-15" as={"span"} variant={"body-sm"}>{"Ennis"}</Text><Text key="lodging-15" as={"span"} variant={"body-sm"}>{"Fishing retreats"}</Text><Text key="city-16" as={"span"} variant={"body-sm"}>{"Choteau"}</Text><Text key="lodging-16" as={"span"} variant={"body-sm"}>{"Prairie stays"}</Text></section><section className="page-Home__footer-support" data-section="footer-support"><Text key="footer-title-0" as={"h2"} variant={"title"}>{"Support"}</Text><Link key="foot-0-0" variant={"footer"}>{"Help Center"}</Link><Link key="foot-0-1" variant={"footer"}>{"Get help with a safety issue"}</Link><Link key="foot-0-2" variant={"footer"}>{"AirCover"}</Link><Link key="foot-0-3" variant={"footer"}>{"Travel insurance"}</Link><Link key="foot-0-4" variant={"footer"}>{"Anti-discrimination"}</Link><Link key="foot-0-5" variant={"footer"}>{"Disability support"}</Link><Link key="foot-0-6" variant={"footer"}>{"Cancellation options"}</Link><Link key="foot-0-7" variant={"footer"}>{"Report a neighborhood concern"}</Link></section><section className="page-Home__footer-hosting" data-section="footer-hosting"><Text key="footer-title-1" as={"h2"} variant={"title"}>{"Hosting"}</Text><Link key="foot-1-0" variant={"footer"}>{"Airbnb your home"}</Link><Link key="foot-1-1" variant={"footer"}>{"Airbnb your experience"}</Link><Link key="foot-1-2" variant={"footer"}>{"Airbnb your service"}</Link><Link key="foot-1-3" variant={"footer"}>{"AirCover for Hosts"}</Link><Link key="foot-1-4" variant={"footer"}>{"Hosting resources"}</Link><Link key="foot-1-5" variant={"footer"}>{"Community forum"}</Link><Link key="foot-1-6" variant={"footer"}>{"Hosting responsibly"}</Link><Link key="foot-1-7" variant={"footer"}>{"Airbnb-friendly apartments"}</Link><Link key="foot-1-8" variant={"footer"}>{"Join a free hosting class"}</Link><Link key="foot-1-9" variant={"footer"}>{"Find a co-host"}</Link><Link key="foot-1-10" variant={"footer"}>{"Refer a host"}</Link></section><section className="page-Home__footer-airbnb" data-section="footer-airbnb"><Text key="footer-title-2" as={"h2"} variant={"title"}>{"Airbnb"}</Text><Link key="foot-2-0" variant={"footer"}>{"2026 Summer Release"}</Link><Link key="foot-2-1" variant={"footer"}>{"Newsroom"}</Link><Link key="foot-2-2" variant={"footer"}>{"Careers"}</Link><Link key="foot-2-3" variant={"footer"}>{"Investors"}</Link><Link key="foot-2-4" variant={"footer"}>{"Gift cards"}</Link><Link key="foot-2-5" variant={"footer"}>{"Airbnb.org emergency stays"}</Link></section><section className="page-Home__legal" data-section="legal"><Text key="copyright" as={"p"} variant={"body-sm"}>{"© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"}</Text><Link key="legal-0" variant={"footer"}>{"English (US)"}</Link><Link key="legal-1" variant={"footer"}>{"$ USD"}</Link><Link key="legal-2" variant={"footer"}>{"Facebook"}</Link><Link key="legal-3" variant={"footer"}>{"X"}</Link><Link key="legal-4" variant={"footer"}>{"Instagram"}</Link></section></main>);
}
