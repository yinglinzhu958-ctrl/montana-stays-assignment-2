// ds-page-plan: docs/plans/pages/MontanaStays.md e69ba1a67dbbf71f33a18a8f665fcc6def38c6f5d6ef9ed8d75b9b15b7512f1e
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import "./BookingConfirmationPage.css";

export default function BookingConfirmationPage() {
  const trip = {
    listingName: "Rillway Cabin", photo: new URL("../../my-assets/images/rillway-cabin-exterior.png", import.meta.url).href, photoAlt: "Rillway Cabin in a forest clearing",
    description: "Entire cabin", checkIn: "12/12/2026", checkOut: "12/17/2026",
    dateLabel: "Dec 12 – 17, 2026", nights: 5, guests: 1, rate: 500, discount: 300,
    cleaning: 200, service: 0, rating: 4.91, reviews: 110, hostLabel: "Superhost",
    cancellation: "Review the cabin policy before making a reservation.",
    propertyNote: "Guest favourite · A forest retreat in Montana", propertyIcon: new URL("../../my-assets/images/kit-diamond.png", import.meta.url).href,
  };
  return (
    <main className="page-BookingConfirmation">
      <section className="page-BookingConfirmation__header" data-section="header">
        <Navigation key="navigation" variant={"main"} showCompactSearch={false} homeHref={"/"}></Navigation>
      </section>
      <section className="page-BookingConfirmation__title" data-section="title">
        <Button key="back" linkAppearance={"back"} reservationLink={{"href":"/listing/rillway-cabin"}}>{"Back"}</Button>
        <Text key="confirm-heading" as={"h1"} variant={"stayHeading"}>{"Booking confirmation"}</Text>
      </section>
      <section className="page-BookingConfirmation__panels" data-section="panels">
        <Accordion key="steps" presentation={"booking"} items={[{"id":"confirmed","title":"1. Booking confirmed","content":"Rillway Cabin · Townsend, Montana\n\nDec 12 – 17, 2026 · 5 nights · 1 guest\n\nClassroom booking preview. No reservation was made and no payment was taken."},{"id":"trip","title":"2. Trip details","content":"Check-in: December 12, 2026\nCheckout: December 17, 2026\n5 nights · 1 guest · Total: $2,400 USD"},{"id":"before","title":"3. Before you go","content":"Bring your own drinking water, bedding and propane for the stove. This rustic cabin has no electricity or running water."}]} defaultOpen={["confirmed"]} contentItemId={"confirmed"}>
        <Button key="return-home" linkAppearance={"backToStays"} reservationLink={{"href":"/"}}>{"Back to stays"}</Button></Accordion>
      </section>
      <section className="page-BookingConfirmation__receipt" data-section="receipt">
        <Card key="booking-receipt" presentation={"receipt"} trip={trip}></Card>
      </section>
      <section className="page-BookingConfirmation__footer" data-section="footer">
        <Footer key="site-footer" title={"Inspiration for future getaways"} topics={["Popular","Arts & culture","Beach","Mountains","Outdoors","Things to do","Travel tips & inspiration","Airbnb-friendly apartments"]} destinations={[{"name":"Whitefish","description":"Cabin rentals"},{"name":"Missoula","description":"Apartment rentals"},{"name":"Helena","description":"Historic stays"},{"name":"West Glacier","description":"Lodge rentals"},{"name":"Flathead Lake","description":"Lakeside stays"},{"name":"Bigfork","description":"Cottage rentals"},{"name":"Bozeman","description":"Guest suites"},{"name":"Livingston","description":"Riverside stays"},{"name":"Red Lodge","description":"Mountain stays"},{"name":"Big Sky","description":"Chalet rentals"},{"name":"Gardiner","description":"Gateway stays"},{"name":"Townsend","description":"Forest cabins"},{"name":"Kalispell","description":"Vacation rentals"},{"name":"Seeley Lake","description":"Lakeside cabins"},{"name":"Columbia Falls","description":"Family stays"},{"name":"Ennis","description":"Fishing retreats"},{"name":"Choteau","description":"Prairie stays"}]} groups={[{"title":"Support","labels":["Help Center","Get help with a safety issue","AirCover","Travel insurance","Anti-discrimination","Disability support","Cancellation options","Report a neighborhood concern"]},{"title":"Hosting","labels":["Airbnb your home","Airbnb your experience","Airbnb your service","AirCover for Hosts","Hosting resources","Community forum","Hosting responsibly","Airbnb-friendly apartments","Join a free hosting class","Find a co-host","Refer a host"]},{"title":"Airbnb","labels":["2026 Summer Release","Newsroom","Careers","Investors","Gift cards","Airbnb.org emergency stays"]}]} copyright={"© 2026 Airbnb, Inc.   ·   Privacy   ·   Terms   ·   Sitemap"} legal={["English (US)","$ USD","Facebook","X","Instagram"]}></Footer>
      </section>
    </main>
  );
}
