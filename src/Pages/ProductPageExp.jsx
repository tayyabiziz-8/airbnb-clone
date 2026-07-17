import React from "react";
import { useParams } from "react-router-dom";
import cardData1 from "../dummydata/exp1";
import "../styles/ProductPageExp.css";

export default function ProductPageExp() {
  const { id } = useParams();

  const exp = cardData1.find(
    item => item.id === Number(id)
  );

  if (!exp) {
    return <div>Experience not found</div>;
  }

  return (
    <div className="exp-section">

      <div className="top-display">

        <div className="exp-image-grid">
          {exp.images.map((img, index) => (
            <img key={index} src={img} alt="" className="image-property"/>
          ))}
        </div>

        <div className="right-info">
          <h1 className="exp-title">
            {exp.title}
          </h1>

          <p className="exp-subtitle">
            {exp.subtitle}
          </p>

          <div className="subsubtitle">
            {exp.city} · {exp.category}
          </div>

          <div className="icons">
            <span>↗</span>
            <span>♡</span>
          </div>

          <hr className="my-8" />

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg">
                Hosted by {exp.host.name}
              </h3>
              <p className="text-gray-500">
                In partnership with {exp.host.partnership}
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                {exp.venue.name}
              </h3>

              <p className="text-gray-500">
                {exp.venue.city}, {exp.venue.region}
              </p>
            </div>

            {exp.highlights.map(item => (
              <div key={item.title}>
                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="exp-content-section">

        <div>
          <h2 className="left-title">
            What you'll do
          </h2>

          <p className="exp-disc">
            {exp.description}
          </p>

          <div className="space-y-12">
            {exp.itinerary.map((step, index) => (
              <div key={index} className="flex gap-6">
                <img
                  src={step.image}
                  className="w-28 h-28 rounded-3xl object-cover"
                  alt=""
                />

                <div>
                  <h3 className="font-semibold text-2xl">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="exp-booking-card">
          <div className="bg-white border rounded-3xl shadow-lg overflow-hidden">

            <div className="p-8 border-b">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-4xl font-semibold">
                    From ${exp.pricePerGuest}

                    <span className="text-lg font-normal text-gray-500">
                      {" "} / guest
                    </span>
                  </h2>

                  <p className="text-pink-600 mt-2">
                    Free cancellation
                  </p>
                </div>

                <button className="show-btn">
                  Show dates
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {exp.dates.map(date => (
                <div
                  key={date.id}
                  className="border rounded-2xl p-5 hover:border-black cursor-pointer"
                >
                  <h3 className="text-xl font-semibold">
                    {date.date}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {date.time}
                  </p>

                  <div className="text-right mt-3 text-pink-600 font-medium">
                    {date.limited
                      ? `${date.spots} spots left`
                      : `${date.spots} spots available`}
                  </div>
                </div>
              ))}

              <button className="w-full py-4 text-gray-500 hover:underline">
                Show all dates
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}