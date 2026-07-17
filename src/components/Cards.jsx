import { React, useState} from "react";
import "../styles/Cards.css";
import { FaArrowRight} from "react-icons/fa";
import { Link } from "react-router";

export default function Cards({ title, cardData, route="product"}) {

  const [cards, setCards] = useState(cardData);

  const toggleHeart = (id) => {
    setCards(prev =>
      prev.map(card =>
        card.id === id ? { ...card, liked: !card.liked } : card
      )
    );
  };
  return (
    <section className="card-section">
      <div className="section-header">
        <h2>{title}</h2>
        <button className="arrow-btn">
          <FaArrowRight />
        </button>
      </div>

      <div className="card-carousel">
        {cards.map((card) => (
          <Link to={`/${route}/${card.id}`} className="card-card" key={card.id}>
            <div className="image-wrapper">
              <img src={card.images[0]} alt={card.title} />
               {card.favorite && (
                  <div className="guest-fav-pill">
                    Guest favorite
                  </div>
                )}
                {card.original && (
                  <div className="guest-fav-pill">
                    Original
                  </div>
                )}
                {card.popular && (
                  <div className="guest-fav-pill">
                    Popular
                  </div>
                )}
              <div className={`heart ${card.liked ? "filled" : " "}`}
                onClick = {() => toggleHeart(card.id) }>
                 {card.liked ? "♥" : "♡"}
              </div>
            </div>

            <h3 className="title">{card.title}</h3>

            <p className="details">
              {card.price} · ★ {card.rating}
            </p>
          </Link>
        ))}

        <div className="see-all-card">
          <button>See all →</button>
        </div>
      </div>
    </section>
  );
};