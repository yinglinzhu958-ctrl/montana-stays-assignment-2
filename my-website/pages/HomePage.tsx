// ds-page-plan: docs/plans/pages/MontanaStays.md e69ba1a67dbbf71f33a18a8f665fcc6def38c6f5d6ef9ed8d75b9b15b7512f1e
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { StayGallery } from "@/components/StayGallery";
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
  const listings = [
    { ...stay1, category: "cabin" },
    { ...stay2, category: "cabin" },
    { ...stay3, category: "cabin" },
    { ...stay4, category: "cabin" },
    { ...stay5, category: "lookout" },
    { ...stay6, category: "lookout" },
    { ...stay7, category: "lookout" },
    { ...stay8, category: "cabin" },
    { ...stay9, category: "lodge" },
    { ...stay10, category: "lodge" },
    { ...stay11, category: "lodge" },
    { ...stay12, category: "lodge" },
  ];
  const icon0 = imageUrl("kit-diamond") ?? "";
  const icon1 = imageUrl("kit-house") ?? "";
  const icon2 = imageUrl("kit-hotel") ?? "";
  const icon3 = imageUrl("kit-clock") ?? "";
  const icon4 = imageUrl("kit-tags") ?? "";
  const ninko = { ...stay2, description: "Reservation code: MT26-5100" };
  const mission = { ...stay6, description: "Reservation code: MT26-5101" };
  const miller = { ...stay8, description: "Reservation code: MT26-5102" };
  const kenck = { ...stay4, description: "Reservation code: MT26-5103" };
  return (
    <main className="page-Home">
      <section className="page-Home__header" data-section="header">
        <Navigation key="navigation" variant={"main"} showCompactSearch={false} homeHref={"/"}></Navigation>
      </section>
      <section className="page-Home__hero" data-section="hero">
        <img key="hero-photo" className="page-Home__hero-photo" src={imageUrl("montana-hero")} alt={"Montana landscape behind the home search"} />
      </section>
      <section className="page-Home__welcome" data-section="welcome">
        <Text key="home-title" as={"h1"} variant={"hero"} tone={"onPhoto"}>{"Start your trip to Montana"}</Text>
      </section>
      <section className="page-Home__service-diamond" data-section="service-diamond">
        <Card key="tile-diamond" presentation={"serviceTile"} serviceIcon={icon0}></Card>
        <Text key="label-diamond" as={"span"} variant={"kitLabel"} tone={"onPhoto"}>{"All"}</Text>
      </section>
      <section className="page-Home__service-house" data-section="service-house">
        <Card key="tile-house" presentation={"serviceTile"} serviceIcon={icon1}></Card>
        <Text key="label-house" as={"span"} variant={"kitLabel"} tone={"onPhoto"}>{"Homes"}</Text>
      </section>
      <section className="page-Home__service-hotel" data-section="service-hotel">
        <Card key="tile-hotel" presentation={"serviceTile"} serviceIcon={icon2}></Card>
        <Text key="label-hotel" as={"span"} variant={"kitLabel"} tone={"onPhoto"}>{"Hotels"}</Text>
      </section>
      <section className="page-Home__service-clock" data-section="service-clock">
        <Card key="tile-clock" presentation={"serviceTile"} serviceIcon={icon3}></Card>
        <Text key="label-clock" as={"span"} variant={"kitLabel"} tone={"onPhoto"}>{"Experiences"}</Text>
      </section>
      <section className="page-Home__service-tags" data-section="service-tags">
        <Card key="tile-tags" presentation={"serviceTile"} serviceIcon={icon4}></Card>
        <Text key="label-tags" as={"span"} variant={"kitLabel"} tone={"onPhoto"}>{"Services"}</Text>
      </section>
      <section className="page-Home__search" data-section="search">
        <Navigation key="search-bar" variant={"expandedStays"}></Navigation>
      </section>
      <section className="page-Home__reservations" data-section="reservations">
        <Card key="past-ninko" presentation={"pastStay"} staySummary={ninko}></Card>
        <Card key="past-mission" presentation={"pastStay"} staySummary={mission}></Card>
        <Card key="past-miller" presentation={"pastStay"} staySummary={miller}></Card>
        <Card key="past-kenck" presentation={"pastStay"} staySummary={kenck}></Card>
      </section>
      <section className="page-Home__gallery-title" data-section="gallery-title">
        <Text key="stays-heading" as={"h2"} variant={"stayHeading"}>{"Stays in Montana"}</Text>
      </section>
      <section className="page-Home__gallery" data-section="gallery">
        <StayGallery key="stay-filters" options={[{"label":"All stays","value":"all"},{"label":"Cabins","value":"cabin"},{"label":"Fire lookouts","value":"lookout"},{"label":"Lodges","value":"lodge"}]} stays={listings}></StayGallery>
      </section>
      <section className="page-Home__footer" data-section="footer">
        <Footer key="site-footer" title={"Inspiration for future getaways"} topics={["Popular","Arts & culture","Beach","Mountains","Outdoors","Things to do","Travel tips & inspiration","Airbnb-friendly apartments"]} destinations={[{"name":"Whitefish","description":"Cabin rentals"},{"name":"Missoula","description":"Apartment rentals"},{"name":"Helena","description":"Historic stays"},{"name":"West Glacier","description":"Lodge rentals"},{"name":"Flathead Lake","description":"Lakeside stays"},{"name":"Bigfork","description":"Cottage rentals"},{"name":"Bozeman","description":"Guest suites"},{"name":"Livingston","description":"Riverside stays"},{"name":"Red Lodge","description":"Mountain stays"},{"name":"Big Sky","description":"Chalet rentals"},{"name":"Gardiner","description":"Gateway stays"},{"name":"Townsend","description":"Forest cabins"},{"name":"Kalispell","description":"Vacation rentals"},{"name":"Seeley Lake","description":"Lakeside cabins"},{"name":"Columbia Falls","description":"Family stays"},{"name":"Ennis","description":"Fishing retreats"},{"name":"Choteau","description":"Prairie stays"}]} groups={[{"title":"Support","labels":["Help Center","Get help with a safety issue","AirCover","Travel insurance","Anti-discrimination","Disability support","Cancellation options","Report a neighborhood concern"]},{"title":"Hosting","labels":["Airbnb your home","Airbnb your experience","Airbnb your service","AirCover for Hosts","Hosting resources","Community forum","Hosting responsibly","Airbnb-friendly apartments","Join a free hosting class","Find a co-host","Refer a host"]},{"title":"Airbnb","labels":["2026 Summer Release","Newsroom","Careers","Investors","Gift cards","Airbnb.org emergency stays"]}]} copyright={"© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"} legal={["English (US)","$ USD","Facebook","X","Instagram"]}></Footer>
      </section>
    </main>
  );
}
