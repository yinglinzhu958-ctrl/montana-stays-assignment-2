import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { TripDetails, type StayTrip, type StaySummary } from "./StayDetails";
import pagination from "./artwork/pagination.svg";
import { RatingStar } from "./RatingStar";
import "./Card.css";

export interface CardListing {
  name: string;
  photo: string;
  photoAlt: string;
  description: string;
  dates: string;
  nightlyPrice: number;
  rating: number;
  href?: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  listing?: CardListing;
  presentation?: "standard" | "reservation" | "receipt" | "sleep" | "pastStay" | "serviceTile";
  serviceIcon?: string;
  trip?: StayTrip;
  staySummary?: StaySummary;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, children, listing, presentation = "standard", trip, staySummary, serviceIcon, ...rest },
  ref,
) {
  const classes = [
    "ds-card",
    listing && "ds-card--listing",
    presentation !== "standard" && `ds-card--${presentation}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  let content = children;
  if (presentation === "serviceTile" && serviceIcon) {
    content = <img src={serviceIcon} alt="" />;
  } else if (presentation === "receipt" && trip) {
    content = <>
      <div className="ds-card__receipt-main"><TripDetails trip={trip} receipt /></div>
      <div className="ds-card__cancellation">
        <strong>Cancellation information</strong><span>{trip.cancellation}</span>
        <strong>{trip.dateLabel} · {trip.guests} {trip.guests === 1 ? "guest" : "guests"}</strong>
      </div>
      <div className="ds-card__property-note"><img src={trip.propertyIcon} alt="" />{trip.propertyNote}</div>
    </>;
  } else if (presentation === "reservation" && trip) {
    content = <TripDetails trip={trip} receipt={false}>{children}</TripDetails>;
  } else if (staySummary && presentation === "sleep") {
    content = <>
      <img className="ds-card__sleep-photo" src={staySummary.photo} alt={staySummary.photoAlt} />
      <strong>{staySummary.name}</strong><span>{staySummary.description}</span>
    </>;
  } else if (staySummary && presentation === "pastStay") {
    content = <>
      <strong>Your reservation</strong>
      <div className="ds-card__past-detail">
        <img src={staySummary.photo} alt={staySummary.photoAlt} />
        <div><small>PAST STAY</small><strong>{staySummary.name}</strong><small>{staySummary.description}</small></div>
      </div>
    </>;
  } else if (listing) {
    const score = listing.rating.toFixed(2);
    content = (
      <>
        <div className="ds-card__media">
          <img className="ds-card__photo" src={listing.photo} alt={listing.photoAlt} />
          <svg className="ds-card__heart" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="currentColor" fillOpacity="0.3" stroke="var(--color-bg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <img className="ds-card__pagination" src={pagination} alt="" />
        </div>
        <div className="ds-card__details">
          <div className="ds-card__headline">
            <strong>{listing.name}</strong>
            <span className="ds-card__rating" role="img" aria-label={`Rated ${score} out of 5`}>
              <span className="ds-card__star">
                <RatingStar />
              </span>
              {score}
            </span>
          </div>
          <span>{listing.description}</span>
          <span>{listing.dates}</span>
          <strong className="ds-card__price">${listing.nightlyPrice} night</strong>
        </div>
      </>
    );
    if (listing.href) {
      content = <a className="ds-card__destination" href={listing.href} aria-label={`View ${listing.name}`}>{content}</a>;
    }
  }
  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {content}
    </div>
  );
});
