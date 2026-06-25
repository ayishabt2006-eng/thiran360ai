import { useState } from "react";

function Menu() {
  const [search, setSearch] = useState("");

  const foods = [
    {
      id: 1,
      name: "🍗 Chicken Biryani",
      img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
      price: "₹220",
    },
    {
      id: 2,
      name: "🥩 Mutton Biryani",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500",
      price: "₹280",
    },
    {
      id: 3,
      name: "🧈 Butter Chicken",
      img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
      price: "₹260",
    },
    {
      id: 4,
      name: "🔥 Chicken Grill",
      img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500",
      price: "₹350",
    },
    {
      id: 5,
      name: "🍢 Chicken Tandoori",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
      price: "₹320",
    },
    {
      id: 6,
      name: "🍕 Pizza",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      price: "₹299",
    },
    {
      id: 7,
      name: "🍔 Chicken Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      price: "₹199",
    },
    {
      id: 8,
      name: "🍜 Noodles",
      img: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=500",
      price: "₹180",
    }
  ];

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>
        🍽️ Sri Bannari Amman Mess Menu
      </h1>

      <input
        type="text"
        placeholder="🔍 Search Food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          margin: "20px 0",
          borderRadius: "10px",
          border: "1px solid #ccc"
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px"
        }}
      >
        {filteredFoods.map((food) => (
          <div
            key={food.id}
            style={{
              background: "#fff",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              overflow: "hidden"
            }}
          >
            <img
              src={food.img}
              alt={food.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "15px" }}>
              <h3>{food.name}</h3>
              <h4 style={{ color: "orangered" }}>
                {food.price}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;