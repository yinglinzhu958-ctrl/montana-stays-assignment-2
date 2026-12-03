import rillway from "../../my-assets/images/rillway-cabin-exterior.png";
import ninko from "../../my-assets/images/ninko-cabin.png";
import schnaus from "../../my-assets/images/schnaus-cabin.png";
import kenck from "../../my-assets/images/kenck-cabin.png";
import garnet from "../../my-assets/images/garnet-mountain-lookout.jpg";
import mission from "../../my-assets/images/mission-lookout.jpg";
import baldy from "../../my-assets/images/big-creek-baldy-lookout.jpg";
import miller from "../../my-assets/images/miller-cabin.jpg";

export type StayFilter = "all" | "cabin" | "lookout";
type Stay = {
  name: string;
  type: Exclude<StayFilter, "all">;
  section: "cabins" | "more";
  photo: string;
};

export const montanaStays: readonly Stay[] = [
  { name: "Rillway Cabin", type: "cabin", section: "cabins", photo: rillway },
  { name: "Ninko Cabin", type: "cabin", section: "cabins", photo: ninko },
  { name: "Schnaus Cabin", type: "cabin", section: "cabins", photo: schnaus },
  { name: "Kenck Cabin", type: "cabin", section: "cabins", photo: kenck },
  { name: "Garnet Mountain Lookout", type: "lookout", section: "more", photo: garnet },
  { name: "Mission Lookout", type: "lookout", section: "more", photo: mission },
  { name: "Big Creek Baldy Lookout", type: "lookout", section: "more", photo: baldy },
  { name: "Miller Cabin", type: "cabin", section: "more", photo: miller },
];

export function visibleStays(filter: StayFilter) {
  return filter === "all" ? montanaStays : montanaStays.filter((stay) => stay.type === filter);
}
