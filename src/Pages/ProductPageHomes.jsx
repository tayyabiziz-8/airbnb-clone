import React from "react";
import { useParams } from "react-router-dom";
import cardData1 from "../dummydata/city1";
import "../styles/ProductPageHomes.css"
import { FaStar, FaUserCircle } from "react-icons/fa";

export default function ProductPageHomes() {
  const { id } = useParams();

  const product = cardData1.find(
    item => item.id === Number(id)
  );

  if (!product) {
    return <h1>Listing not found</h1>;
  }

  return (
    <div className="product-page-section">

      <h1 className="product-title">
        {product.title}
      </h1>

      <div className="image-grid">

        <img src={product.images[0]} className="featured-img"/>

        {product.images.slice(1,5).map((img,index)=>(
          <img key={index} src={img} className="other-img" alt="product_image"/>
        ))}
      </div>

      <div className="content-section">

        <div className="col-span-2">

          <p className="product-loc">
            Entire rental unit in {product.location}
          </p>

          <p className="room-detail">
            {product.guests} guests ·
            {" "}{product.bedrooms} bedroom ·
            {" "}{product.beds} bed ·
            {" "}{product.bathrooms} bath
          </p>
          
          <div className="rating-reviews">
            <a className="mt-2"><FaStar/></a>
            <a className="ml-1 text-[20px] mr-1">{product.rating}</a>
            <a className="mt-1">· {" "}{product.reviews} reviews</a>
          </div>

          <hr className="my-8"/>
          <div className="flex">
            <a className="mt-1 text-2xl pr-3"> <FaUserCircle/> </a>
            <p className="host-disc">
              Hosted by {" "} {product.host}
            </p>
          </div>
          <hr className="my-8"/>

          <h3 className="amenities-heading">
            What this place offers
          </h3>

          <div className="amenities-disc">
            {product.amenities.map(item=>(
              <div key={item} className="item-list">
                ✓ {item}
              </div>
            ))}
          </div>

        </div>

        <div className="booking-card">

          <div className="price-bc">
            ${product.pricePerNight * 2}
            <span className="text-base font-normal">
              { } for 2 nights
            </span>
          </div>

          <div className="entry-box">
            <div className="upper-box">
              <div className="border-r p-3">
                Check-in
              </div>

              <div className="p-3">
                Checkout
              </div>
            </div>

            <div className="lower-box">
              Guests
            </div>
          </div>

          <button className="rsv-btn">
            Reserve
          </button>

          <p className="chrg-txt">
            You won't be charged yet
          </p>
        </div>
      </div>
    </div>
  );
}