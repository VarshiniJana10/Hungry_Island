import React, { useState } from "react";
import "./Menu.css";

const categories = [
  "Soups",
  "Veg Starters",
  "Non Veg Starters",
  "Sea Food Starters",
  "Veg Curries",
  "Non Veg Curries",
  "Roti's",
  "Tandoori",
  "Fried Rice & Noodles",
  "Veg Biryani",
];

const allItems = [
  {
    name: "TOMATO SOUP",
    desc: "Rich, creamy soup with basil",
    price: 110,
    time: "25 MIN",
    isVeg: true,
    img: "https://source.unsplash.com/200x200/?tomato-soup",
  },
  {
    name: "ITALIAN MINESTRONE",
    desc: "Hearty soup with pasta & veggies",
    price: 110,
    time: "25 MIN",
    isVeg: true,
    img: "https://source.unsplash.com/200x200/?vegetable-soup",
  },
  {
    name: "BROCCOLI & CHEESE",
    desc: "Creamy broccoli with cheddar",
    price: 145,
    time: "25 MIN",
    isVeg: true,
    img: "https://source.unsplash.com/200x200/?broccoli-soup",
  },
  {
    name: "FRENCH ONION",
    desc: "Onion soup with cheese & croutons",
    price: 155,
    time: "25 MIN",
    isVeg: false,
    img: "https://source.unsplash.com/200x200/?onion-soup",
  },
  {
    name: "SWEET CORN",
    desc: "Classic creamy corn soup",
    price: 150,
    time: "25 MIN",
    isVeg: true,
    img: "https://source.unsplash.com/200x200/?corn-soup",
  },
];

export default function MenuUI() {
  const [activeCat, setActiveCat] = useState("Soups");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  let items = allItems;

  if (filter === "Veg") items = items.filter((i) => i.isVeg);
  if (filter === "Non-Veg") items = items.filter((i) => !i.isVeg);

  items = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">

      {/* HEADER */}
      <div className="header">
        <p className="mini">OUR MENU</p>
        <h1>
          EXPLORE OUR <span>👑 ROYAL MENU</span>
        </h1>
        <p className="sub">WE ARE SERVING 150+ ITEMS</p>
      </div>

      {/* SEARCH + FILTER */}
      <div className="top">
        <input
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter">
          {["All", "Veg", "Non-Veg"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="cats">
        {categories.map((c) => (
          <button
            key={c}
            className={activeCat === c ? "active" : ""}
            onClick={() => setActiveCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* SECTION TITLE */}
      <div className="section">SOUPS</div>

      {/* GRID */}
      <div className="grid">
        {items.map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </div>

      {/* FOOT STRIP */}
      <div className="footer-strip">
        <div>🌿 Fresh Ingredients</div>
        <div>👨‍🍳 Expertly Prepared</div>
        <div>👑 Royal Experience</div>
        <div>🛎 Fast & Hygienic Service</div>
      </div>

    </div>
  );
}

/* CARD */
function Card({ item }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">

      <div className="fav" onClick={() => setLiked(!liked)}>
        {liked ? "❤️" : "🤍"}
      </div>

      <img src={item.img} alt="" />

      <h3>{item.name}</h3>

      <p>{item.desc}</p>

      <div className="time">⏱ {item.time}</div>

      <div className="price">₹{item.price}</div>

      <button>ADD TO CART</button>
    </div>
  );
}