import type { ReactNode } from "react";
import { RatingStar } from "./RatingStar";

export interface StayTrip {
  listingName: string;
  photo: string;
  photoAlt: string;
  description: string;
  checkIn: string;
  checkOut: string;
  dateLabel: string;
  nights: number;
  guests: number;
  rate: number;
  discount: number;
  cleaning: number;
  service: number;
  rating: number;
  reviews: number;
  hostLabel?: string;
  cancellation: string;
  propertyNote: string;
  propertyIcon: string;
}

export interface StaySummary {
  name: string;
  description: string;
  photo: string;
  photoAlt: string;
}

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 });

export function TripDetails({ trip, receipt, children }: { trip: StayTrip; receipt: boolean; children?: ReactNode }) {
  const subtotal = trip.rate * trip.nights;
  const nightlyRate = trip.nights > 0 ? (subtotal - trip.discount) / trip.nights : trip.rate;
  const total = subtotal - trip.discount + trip.cleaning + trip.service;
  const guestLabel = `${trip.guests} ${trip.guests === 1 ? "guest" : "guests"}`;
  const rows = [
    { label: `${dollars.format(trip.rate)} × ${trip.nights} nights`, value: subtotal },
    { label: "Long stay discount", value: -trip.discount },
    { label: "Cleaning fee", value: trip.cleaning },
    { label: "Service fee", value: trip.service },
  ];
  return <>
    {receipt ? <>
      <div className="ds-card__receipt-property">
        <img src={trip.photo} alt={trip.photoAlt} />
        <div className="ds-card__receipt-copy">
          <span>{trip.description}</span>
          <strong>{trip.listingName}</strong>
          <span className="ds-card__receipt-rating"><RatingStar /> {trip.rating.toFixed(2)} ({trip.reviews} reviews){trip.hostLabel && ` · ${trip.hostLabel}`}</span>
        </div>
      </div>
      <div className="ds-card__trip-length">{trip.nights} nights · {guestLabel}</div>
      <strong className="ds-card__price-heading">Price details</strong>
    </> : <>
      <div className="ds-card__rate">
        <span><s>{dollars.format(trip.rate)}</s> <strong>{dollars.format(nightlyRate)}</strong> night</span>
        <small><RatingStar /> {trip.rating.toFixed(2)} · <u>{trip.reviews} reviews</u></small>
      </div>
      <dl className="ds-card__trip-fields">
        <div><dt>Check-in</dt><dd>{trip.checkIn}</dd></div>
        <div><dt>Checkout</dt><dd>{trip.checkOut}</dd></div>
        <div><dt>Guests</dt><dd>{guestLabel}</dd></div>
      </dl>
      {children}
      <p className="ds-card__charge-note">You won’t be charged yet</p>
    </>}
    <dl className="ds-card__fees">
      {rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd className={!receipt && row.value < 0 ? "ds-card__discount" : undefined}>{dollars.format(row.value)}</dd></div>)}
      <div className="ds-card__total"><dt>{receipt ? "Total (USD)" : "Total before taxes"}</dt><dd>{dollars.format(total)}</dd></div>
    </dl>
  </>;
}
