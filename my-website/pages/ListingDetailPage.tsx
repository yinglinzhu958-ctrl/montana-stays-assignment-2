// ds-page-plan: docs/plans/pages/MontanaStays.md e69ba1a67dbbf71f33a18a8f665fcc6def38c6f5d6ef9ed8d75b9b15b7512f1e
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { StaySave } from "@/components/StaySave";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {
  const trip = {
    listingName: "Rillway Cabin", photo: imageUrl("rillway-cabin-exterior") ?? "", photoAlt: "Rillway Cabin in a forest clearing",
    description: "Entire cabin", checkIn: "12/12/2026", checkOut: "12/17/2026",
    dateLabel: "Dec 12 – 17, 2026", nights: 5, guests: 1, rate: 500, discount: 300,
    cleaning: 200, service: 0, rating: 4.91, reviews: 110, hostLabel: "Superhost",
    cancellation: "Review the cabin policy before making a reservation.",
    propertyNote: "Guest favourite · A forest retreat in Montana", propertyIcon: imageUrl("kit-diamond") ?? "",
  };
  const bunks = { name: "Bunk room", description: "3 sets of bunk beds", photo: imageUrl("rillway-gallery-bunks") ?? "", photoAlt: "Wooden bunk beds inside Rillway Cabin" };
  const beds = { ...bunks, name: "Bunk arrangement", description: "Bring your own bedding" };
  return (
    <main className="page-ListingDetail">
      <section className="page-ListingDetail__header" data-section="header">
        <Navigation key="navigation" variant={"main"} showCompactSearch={true} homeHref={"/"}></Navigation>
      </section>
      <section className="page-ListingDetail__title" data-section="title">
        <Text key="listing-name" as={"h1"} variant={"stayHeading"}>{"Rillway Cabin"}</Text>
      </section>
      <section className="page-ListingDetail__actions" data-section="actions">
        <Button key="share" presentation={"caption"}>{"Share"}</Button>
        <StaySave key="save" />
      </section>
      <section className="page-ListingDetail__photos" data-section="photos">
        <img key="photo-exterior" className="page-ListingDetail__photo-exterior" src={imageUrl("rillway-gallery-exterior")} alt={"Rillway Cabin exterior in a clearing"} />
        <img key="photo-road" className="page-ListingDetail__photo-road" src={imageUrl("rillway-gallery-road")} alt={"Approach to the cabin from the road"} />
        <img key="photo-side" className="page-ListingDetail__photo-side" src={imageUrl("rillway-gallery-side")} alt={"Side view of the rustic log cabin"} />
        <img key="photo-bunks" className="page-ListingDetail__photo-bunks" src={imageUrl("rillway-gallery-bunks")} alt={"Bunk beds inside Rillway Cabin"} />
        <img key="photo-fireplace" className="page-ListingDetail__photo-fireplace" src={imageUrl("rillway-gallery-fireplace")} alt={"Fireplace in the cabin"} />
      </section>
      <section className="page-ListingDetail__photo-label" data-section="photo-label">
        <Button key="show-photos" presentation={"photoCaption"}>{"Show all photos"}</Button>
      </section>
      <section className="page-ListingDetail__about" data-section="about">
        <Text key="about-heading" as={"h2"} variant={"stayHeading"}>{"Entire cabin in Townsend, Montana"}</Text>
        <Text key="sleeps" as={"p"} variant={"kitBody"}>{"Up to 6 guests · 1 bunk room · 3 sets of bunk beds"}</Text>
      </section>
      <section className="page-ListingDetail__booking" data-section="booking">
        <Card key="reservation-card" presentation={"reservation"} trip={trip}>
        <Button key="reserve" linkAppearance={"reserve"} reservationLink={{"href":"/booking-confirmation"}}>{"Reserve"}</Button></Card>
      </section>
      <section className="page-ListingDetail__guest-rating" data-section="guest-rating">
        <img key="rating-art" className="page-ListingDetail__rating-art" src={imageUrl("kit-diamond")} alt={""} />
        <Text key="guest-title" as={"span"} variant={"kitLabel"}>{"Guest favourite"}</Text>
        <Text key="guest-note" as={"span"} variant={"kitBody"}>{"One of the most loved cabins, according to guests"}</Text>
        <Text key="rating" as={"span"} variant={"kitLabel"}>{"4.91 Rating"}</Text>
        <Text key="reviews" as={"span"} variant={"kitLabel"}>{"110 Reviews"}</Text>
      </section>
      <section className="page-ListingDetail__highlight-0" data-section="highlight-0">
        <img key="hl-img-0" className="page-ListingDetail__hl-img-0" src={imageUrl("kit-diamond")} alt={""} />
        <Text key="hl-title-0" as={"span"} variant={"kitLabel"}>{"Guest favourite"}</Text>
        <Text key="hl-note-0" as={"p"} variant={"kitBody"}>{"A quiet forest stay that guests return to year after year."}</Text>
      </section>
      <section className="page-ListingDetail__highlight-1" data-section="highlight-1">
        <img key="hl-img-1" className="page-ListingDetail__hl-img-1" src={imageUrl("kit-house")} alt={""} />
        <Text key="hl-title-1" as={"span"} variant={"kitLabel"}>{"Beside Deep Creek"}</Text>
        <Text key="hl-note-1" as={"p"} variant={"kitBody"}>{"Explore trails in Helena–Lewis and Clark National Forest."}</Text>
      </section>
      <section className="page-ListingDetail__highlight-2" data-section="highlight-2">
        <img key="hl-img-2" className="page-ListingDetail__hl-img-2" src={imageUrl("kit-tags")} alt={""} />
        <Text key="hl-title-2" as={"span"} variant={"kitLabel"}>{"A rustic cabin with a fireplace"}</Text>
        <Text key="hl-note-2" as={"p"} variant={"kitBody"}>{"Bring drinking water, bedding and propane for the stove."}</Text>
      </section>
      <section className="page-ListingDetail__highlight-3" data-section="highlight-3">
        <img key="hl-img-3" className="page-ListingDetail__hl-img-3" src={imageUrl("kit-clock")} alt={""} />
        <Text key="hl-title-3" as={"span"} variant={"kitLabel"}>{"Unplug in the forest"}</Text>
        <Text key="hl-note-3" as={"p"} variant={"kitBody"}>{"There is no electricity or running water at this cabin."}</Text>
      </section>
      <section className="page-ListingDetail__highlight-4" data-section="highlight-4">
        <img key="hl-img-4" className="page-ListingDetail__hl-img-4" src={imageUrl("kit-guesthouse")} alt={""} />
        <Text key="hl-title-4" as={"span"} variant={"kitLabel"}>{"Hosted by the forest cabin team"}</Text>
        <Text key="hl-note-4" as={"p"} variant={"kitBody"}>{"Montana cabin stays · Townsend, Montana"}</Text>
      </section>
      <section className="page-ListingDetail__description" data-section="description">
        <Card key="translated">
        <Text key="translated-text" as={"p"} variant={"kitBody"}>{"Some information has been automatically translated.  Show original"}</Text></Card>
        <Text key="forest" as={"p"} variant={"body"}>{"A log cabin beside Deep Creek in the Helena–Lewis and Clark National Forest. The fireplace insert warms the room after an afternoon on the trail."}</Text>
        <Text key="forest-two" as={"p"} variant={"body"}>{"The bunk room sleeps up to six guests. Pack bedding and drinking water for a peaceful stay off the grid."}</Text>
        <Button key="read-more" presentation={"caption"}>{"Show more"}</Button>
      </section>
      <section className="page-ListingDetail__sleep-title" data-section="sleep-title">
        <Text key="sleep-heading" as={"h2"} variant={"stayHeading"}>{"Where you’ll sleep"}</Text>
      </section>
      <section className="page-ListingDetail__sleep" data-section="sleep">
        <Card key="sleep-bunks" presentation={"sleep"} staySummary={bunks}></Card>
        <Card key="sleep-beds" presentation={"sleep"} staySummary={beds}></Card>
      </section>
      <section className="page-ListingDetail__footer" data-section="footer">
        <Footer key="site-footer" title={"Inspiration for future getaways"} topics={["Popular","Arts & culture","Beach","Mountains","Outdoors","Things to do","Travel tips & inspiration","Airbnb-friendly apartments"]} destinations={[{"name":"Whitefish","description":"Cabin rentals"},{"name":"Missoula","description":"Apartment rentals"},{"name":"Helena","description":"Historic stays"},{"name":"West Glacier","description":"Lodge rentals"},{"name":"Flathead Lake","description":"Lakeside stays"},{"name":"Bigfork","description":"Cottage rentals"},{"name":"Bozeman","description":"Guest suites"},{"name":"Livingston","description":"Riverside stays"},{"name":"Red Lodge","description":"Mountain stays"},{"name":"Big Sky","description":"Chalet rentals"},{"name":"Gardiner","description":"Gateway stays"},{"name":"Townsend","description":"Forest cabins"},{"name":"Kalispell","description":"Vacation rentals"},{"name":"Seeley Lake","description":"Lakeside cabins"},{"name":"Columbia Falls","description":"Family stays"},{"name":"Ennis","description":"Fishing retreats"},{"name":"Choteau","description":"Prairie stays"}]} groups={[{"title":"Support","labels":["Help Center","Get help with a safety issue","AirCover","Travel insurance","Anti-discrimination","Disability support","Cancellation options","Report a neighborhood concern"]},{"title":"Hosting","labels":["Airbnb your home","Airbnb your experience","Airbnb your service","AirCover for Hosts","Hosting resources","Community forum","Hosting responsibly","Airbnb-friendly apartments","Join a free hosting class","Find a co-host","Refer a host"]},{"title":"Airbnb","labels":["2026 Summer Release","Newsroom","Careers","Investors","Gift cards","Airbnb.org emergency stays"]}]} copyright={"© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"} legal={["English (US)","$ USD","Facebook","X","Instagram"]}></Footer>
      </section>
    </main>
  );
}
