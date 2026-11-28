import { format, parse } from "date-fns";
import { itineraryData } from "./itineraryData";

type ScheduleItem = (typeof itineraryData.days)[number]["schedule"][number];

type FullDayViewProps = {
    schedule: ScheduleItem[] | undefined;
    dayTitle: string | undefined;
}

const categoryLabels: Record<string, string> = {
    logistics: "Travel",
    flight: "Travel",
    activity: "Explore",
    sightseeing: "Explore",
    break: "Explore",
    shopping: "Explore",
    dining: "Food",
    breakfast: "Food",
    bakery: "Food",
    food_tour: "Food",
};

export const FullDayView = ({ schedule, dayTitle }: FullDayViewProps) => {
    return (
        <div className="fullDayView">
            {dayTitle && <h2>{dayTitle}</h2>}
            {schedule && schedule.length > 0
                ? schedule.map((item) => (
                    <article
                        key={`${item.time}-${item.activity}`}
                        className="event"
                    >
                        <time className="event__time" dateTime={item.time}>
                            {format(parse(item.time, "HH:mm", new Date()), "h:mm a")}
                        </time>
                        <div className="event__timeline" aria-hidden="true">
                            <span />
                        </div>
                        <div className="event__content">
                            <div className="event__heading">
                                <h3>{item.activity}</h3>
                                <span className="event__tag">
                                    {categoryLabels[item.type] ?? item.type.replaceAll("_", " ")}
                                </span>
                            </div>
                            <div className="event__actions">
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.activity)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View on map
                                </a>
                                <label>
                                    <input type="checkbox" />
                                    <span>Done</span>
                                </label>
                            </div>
                            {"highlights" in item && item.highlights && (
                                <ul className="event__highlights">
                                    {item.highlights.map((highlight) => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>
                ))
                : <p className="empty-schedule">
                    {schedule ? "No stops match this filter." : "Pick a day to see the plan."}
                </p>}
        </div>
    )
}