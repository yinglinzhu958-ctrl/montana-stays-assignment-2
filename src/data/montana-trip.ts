import type { StayTrip } from "../components/Card";
import exterior from "../../my-assets/images/rillway-cabin-exterior.png";
import diamond from "../../my-assets/images/kit-diamond.png";

export const rillwayTrip: StayTrip = {
  listingName: "Rillway Cabin", photo: exterior, photoAlt: "Rillway Cabin in a forest clearing",
  description: "Entire cabin", checkIn: "12/12/2026", checkOut: "12/17/2026",
  dateLabel: "Dec 12 – 17, 2026", nights: 5, guests: 1, rate: 500, discount: 300,
  cleaning: 200, service: 0, rating: 4.91, reviews: 110, hostLabel: "Superhost",
  cancellation: "Review the cabin policy before making a reservation.",
  propertyNote: "Guest favourite · A forest retreat in Montana", propertyIcon: diamond,
};
