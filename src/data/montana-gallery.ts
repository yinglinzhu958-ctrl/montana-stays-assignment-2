import { montanaStays } from "./montana-stays";
import type { GalleryListing } from "../components/StayGallery";

export const stayOptions = [
  { label: "All stays", value: "all" },
  { label: "Cabins", value: "cabin" },
  { label: "Fire lookouts", value: "lookout" },
  { label: "Lodges", value: "lodge" },
];

const details = {
  "Rillway Cabin": {
    "description": "Entire cabin",
    "dates": "Dec 12 - 17",
    "nightlyPrice": 440,
    "rating": 4.91,
    "photoAlt": "Log cabin with a metal roof in a clearing surrounded by trees",
    "href": "/listing/rillway-cabin"
  },
  "Ninko Cabin": {
    "description": "Flathead National Forest",
    "dates": "Dec 18 - 21",
    "nightlyPrice": 125,
    "rating": 4.82,
    "photoAlt": "Wood-paneled kitchen inside Ninko Cabin"
  },
  "Schnaus Cabin": {
    "description": "Flathead National Forest",
    "dates": "Dec 21 - 24",
    "nightlyPrice": 145,
    "rating": 4.87,
    "photoAlt": "Schnaus Cabin in Montana"
  },
  "Kenck Cabin": {
    "description": "Forest cabin",
    "dates": "Dec 26 - 29",
    "nightlyPrice": 120,
    "rating": 4.85,
    "photoAlt": "Kenck Cabin in Montana"
  },
  "Garnet Mountain Lookout": {
    "description": "Gallatin Gateway, Montana",
    "dates": "Availability varies",
    "nightlyPrice": 65,
    "rating": 4.61,
    "photoAlt": "Garnet Mountain Lookout in Montana"
  },
  "Mission Lookout": {
    "description": "Swan Lake, Montana",
    "dates": "Availability varies",
    "nightlyPrice": 45,
    "rating": 4.83,
    "photoAlt": "Mission Lookout in Montana"
  },
  "Big Creek Baldy Lookout": {
    "description": "Libby, Montana",
    "dates": "Availability varies",
    "nightlyPrice": 55,
    "rating": 4.63,
    "photoAlt": "Big Creek Baldy Lookout in Montana"
  },
  "Miller Cabin": {
    "description": "Townsend, Montana",
    "dates": "Availability varies",
    "nightlyPrice": 45,
    "rating": 4.37,
    "photoAlt": "Miller Cabin in Montana"
  },
  "Lake McDonald Lodge": {
    "description": "Lake McDonald",
    "dates": "Dec 12 – 17",
    "nightlyPrice": 285,
    "rating": 4.93,
    "photoAlt": "Lake McDonald Lodge in Montana"
  },
  "Many Glacier Lodge": {
    "description": "Swiftcurrent Lake",
    "dates": "Dec 12 – 17",
    "nightlyPrice": 310,
    "rating": 4.95,
    "photoAlt": "Many Glacier Lodge in Montana"
  },
  "Cedar Hall Lodge": {
    "description": "West Glacier",
    "dates": "Dec 12 – 17",
    "nightlyPrice": 218,
    "rating": 4.87,
    "photoAlt": "Cedar Hall Lodge in Montana"
  },
  "Ptarmigan Trail Lodge": {
    "description": "Glacier Valley",
    "dates": "Dec 12 – 17",
    "nightlyPrice": 244,
    "rating": 4.9,
    "photoAlt": "Ptarmigan Trail Lodge in Montana"
  }
} satisfies Record<string, Omit<GalleryListing, "name" | "photo" | "category">>;

export const galleryListings: GalleryListing[] = montanaStays.map(stay => ({
  name: stay.name,
  photo: stay.photo,
  category: stay.type,
  ...details[stay.name as keyof typeof details],
}));
