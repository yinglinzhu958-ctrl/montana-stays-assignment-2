import rillway from "../../my-assets/images/rillway-cabin-exterior.png";
import ninko from "../../my-assets/images/ninko-cabin.png";
import schnaus from "../../my-assets/images/schnaus-cabin.png";
import kenck from "../../my-assets/images/kenck-cabin.png";
import garnet from "../../my-assets/images/garnet-mountain-lookout.jpg";
import mission from "../../my-assets/images/mission-lookout.jpg";
import baldy from "../../my-assets/images/big-creek-baldy-lookout.jpg";
import miller from "../../my-assets/images/miller-cabin.jpg";
import lakeMcDonald from "../../my-assets/images/montana-lodge-1.jpg";
import manyGlacier from "../../my-assets/images/montana-lodge-2.jpg";
import cedarHall from "../../my-assets/images/montana-lodge-3.jpg";
import ptarmigan from "../../my-assets/images/montana-lodge-4.jpg";

export type StayFilter = "all" | "cabin" | "lookout" | "lodge";
type Stay = {
  name: string;
  type: Exclude<StayFilter, "all">;
  photo: string;
};

export const montanaStays: readonly Stay[] = [
  { name: "Rillway Cabin", type: "cabin", photo: rillway },
  { name: "Ninko Cabin", type: "cabin", photo: ninko },
  { name: "Schnaus Cabin", type: "cabin", photo: schnaus },
  { name: "Kenck Cabin", type: "cabin", photo: kenck },
  { name: "Garnet Mountain Lookout", type: "lookout", photo: garnet },
  { name: "Mission Lookout", type: "lookout", photo: mission },
  { name: "Big Creek Baldy Lookout", type: "lookout", photo: baldy },
  { name: "Miller Cabin", type: "cabin", photo: miller },
  { name: "Lake McDonald Lodge", type: "lodge", photo: lakeMcDonald },
  { name: "Many Glacier Lodge", type: "lodge", photo: manyGlacier },
  { name: "Cedar Hall Lodge", type: "lodge", photo: cedarHall },
  { name: "Ptarmigan Trail Lodge", type: "lodge", photo: ptarmigan },
];

export function visibleStays(filter: StayFilter) {
  return filter === "all" ? montanaStays : montanaStays.filter((stay) => stay.type === filter);
}
