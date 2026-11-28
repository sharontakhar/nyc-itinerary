import { useState } from "react";
import { format, parseISO } from "date-fns";
import { itineraryData } from "./itineraryData";
import { FullDayView } from "./fullDayView";

export const DayCounter = () => {
    // string or null for id
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // return array schedule
    const selectedSchedule = itineraryData.days.find(
        (day) => day.date === selectedId
    )?.schedule;

    const dayTitle = itineraryData.days.find(
        (day) => day.date === selectedId
    )?.title

    const handleClick = (date: string) => {
        setSelectedId(date);
    };

    return (
        <>
        <div className="days">
            <div className="title">
                <div>
                    <p className="eyebrow">The little details</p>
                    <h2>Your itinerary</h2>
                </div>

                <p className="title__hint">Pick a day to see the plan</p>
            </div>
            <div className="day__divider">
                {itineraryData.days.map((d) => (
                    <button 
                    className={`day ${selectedId === d.date ? "day--selected" : ""}`}
                    key={d.date}
                    onClick={() => handleClick(d.date)}
                    >
                        <span>{format(parseISO(d.date), "EEE")}</span>
                        <time dateTime={d.date}>{format(parseISO(d.date), "dd MMM")}</time>
                    </button>
                ))}
            </div>
        </div>
        <FullDayView schedule={selectedSchedule} dayTitle={dayTitle}/>
        </>
    )
}