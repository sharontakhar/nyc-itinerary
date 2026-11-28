import { format, parse, parseISO } from "date-fns";
import type { itineraryData } from "./itineraryData";

type Accommodation = (typeof itineraryData.trip)["accommodation"];
type Trip = typeof itineraryData.trip;
type FlightRowProps = {
    airport: string;
    status: string;
    date: string;
    time: string;
};

type TravelViewProps = {
    accommodation?: Accommodation;
    trip?: Trip;
};

const FlightRow = ({ airport, status, date, time }: FlightRowProps) => (
    <div className="flight-row">
        <div className="flight-row__airport">
            <strong>{airport}</strong>
            <span>{status} · {format(parseISO(date), "d MMM").toUpperCase()}</span>
        </div>
        <div className="flight-route" aria-hidden="true">
            <span>······</span>
            <span>✈</span>
            <span>······</span>
        </div>
        <div className="flight-row__time">
            <strong>{format(parse(time, "HH:mm", new Date()), "HH:mm")}</strong>
            <span>LOCAL TIME</span>
        </div>
    </div>
);

const handyLinks = [
    { icon: "✳", label: "The Elf Experience", query: "The Elf Experience New York" },
    { icon: "◉", label: "Top of the Rock tickets", query: "Top of the Rock tickets" },
    { icon: "♫", label: "Tokyo Record Bar", query: "Tokyo Record Bar New York" },
];

export const TravelView = ({ accommodation, trip }: TravelViewProps) => {
    const arrivalAirport = trip?.flights.departure.route.split("->")[1]?.trim() ?? "JFK";
    const returnAirport = trip?.flights.return.route.split("->")[0]?.trim() ?? "JFK";

    return (
        <section className="travel-section">
            <p className="travel-note">
                Plans are suggestions unless marked booked. Check opening times and availability before travelling.
            </p>

            <div className="travel-card">
                <h2><span aria-hidden="true">✈</span> Travel details</h2>
                {trip && (
                    <div className="flight-list">
                        <FlightRow
                            airport={arrivalAirport}
                            status="ARRIVE"
                            date={trip.startDate}
                            time={trip.flights.departure.arrives}
                        />
                        <FlightRow
                            airport={returnAirport}
                            status="DEPART"
                            date={trip.endDate}
                            time={trip.flights.return.departs}
                        />
                    </div>
                )}

                {accommodation && (
                    <div className="travel-home">
                        <h3><span aria-hidden="true">⌂</span> Your home base</h3>
                        <p>{accommodation.name}</p>
                        <p>{accommodation.address}</p>
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(accommodation.address)}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View on map
                        </a>
                    </div>
                )}
            </div>

            <aside className="heads-up">
                <h2><span aria-hidden="true">✳</span> A little heads-up</h2>
                <p>
                    Keep your first evening flexible: immigration, luggage and traffic can make arrival times unpredictable.
                </p>
            </aside>

            <section className="handy-links">
                <h2>Handy links</h2>
                <ul>
                    {handyLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={`https://www.google.com/search?q=${encodeURIComponent(link.query)}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span aria-hidden="true">{link.icon}</span>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </section>
    );
};
