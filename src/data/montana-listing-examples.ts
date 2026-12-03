import type { CardListing } from "../components/Card";
import rillwayPhoto from "../../my-assets/images/rillway-cabin-exterior.png";
import ninkoPhoto from "../../my-assets/images/ninko-cabin.png";

export const rillwayCabin: CardListing = {
  name: "Rillway Cabin",
  photo: rillwayPhoto,
  photoAlt: "Log cabin with a metal roof in a clearing surrounded by trees",
  description: "Entire cabin",
  dates: "Dec 12 - 17",
  nightlyPrice: 440,
  rating: 4.91,
  href: "/listing/rillway-cabin",
};

export const ninkoCabin: CardListing = {
  name: "Ninko Cabin",
  photo: ninkoPhoto,
  photoAlt: "Exterior of Ninko Cabin in Flathead National Forest",
  description: "Flathead National Forest",
  dates: "Dec 18 - 21",
  nightlyPrice: 125,
  rating: 4.82,
};
