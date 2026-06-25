import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function App() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

 const [search, setSearch] = useState("");
const [category, setCategory] = useState("all");

const cartCount = cartItems.length;
  useEffect(() => {
  const savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  setCartItems(savedCart);
  
}, []);
  const [selectedMenu, setSelectedMenu] = useState(null);

const addToCart = (food) => {
  const updatedCart = [...cartItems, food];

  setCartItems(updatedCart);
  

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );
};
  const orderNow = () => {
    navigate("/order");
  };

  const foods = [
    {
      id: 1,
      name: "🍗Veg Biryani",
      img: "https://img.sanishtech.com/u/eee08c0a80a7633ee49ceec05ff2bd92.jpg",
      price: "₹220",
      category:"veg",
      submenu: [
            "Mushroom Biryani",
            "Paneer Biryani",
            "Gobi Biryani",
            "Veg Dum Biryani",
            "Vegetable Biryani"
       ]
      },
      {
        id: 2,
      name: "🍗Mushroom Biryani",
      img: "https://img.sanishtech.com/u/dc5edffa98683ed5e8ea45032c1a777f.jpg",
      price: "₹220",
      category:"nonveg",
    },
    {
        id: 3,
      name: "🍗Paneer Biryani",
      img: "https://img.sanishtech.com/u/ab2817521935b2759abdd6b871f6bd97.jpg",
      price: "₹220",
      category:"nonveg",
    },
    {
      id: 4,
      name: "🍗Non Veg Biryani",
      img: "https://img.sanishtech.com/u/d2ec2faa911d8e8d6e44c3f1a2490cef.jpg",
      price: "₹220",
      category:"nonveg",
      submenu: [
            "Chicken Biryani",
            "Mutton Biryani",
            "Fish Biryani",
           "Egg Biryani",
            "Prawn Biryani"
   ]
  },
   {
      id: 5,
      name: "🍗Chicken Biryani",
      img: "https://img.sanishtech.com/u/d2ec2faa911d8e8d6e44c3f1a2490cef.jpg",
      price: "₹220",
      category:"nonveg",
    },
    {
      id: 6,
      name: "🍗Mutton Biryani",
      img: "https://img.sanishtech.com/u/6825e41caa7604412dd8ace814c09276.jpg",
      price: "₹220",
      category:"nonveg",
    },
    {
      id: 7,
      name: "🧈 Butter Chicken",
      img: "https://img.sanishtech.com/u/02c047028b0e2070077f0251e51ccddf.jpg",
      price: "₹260",
      category:"nonveg",
    },
      {
    id: 8,
      name: "🧈Panner Butter Masala",
      img: "https://img.sanishtech.com/u/6a6d93cdbaf6eb1da81879f3b9c75844.jpg",
      price: "₹260",
      category:"veg",
    },
    {
      id: 9,
      name: "🔥Non-Veg Grill",
      img: "https://img.sanishtech.com/u/5bc842e839913f7a78a0f9c14c36095c.webp",
      price: "₹350",
      category:"nonveg",
      submenu: [
    "Chicken Grill",
    "Mutton Grill",
    "Fish Grill",
    "Prawn Grill",
    "Turkey Grill",
    "Pepper Chicken Grill"
  ]
    },
    {
      id: 10,
      name: "🔥chicken Grill",
      img: "https://img.sanishtech.com/u/5bc842e839913f7a78a0f9c14c36095c.webp",
      price: "₹350",
      category:"nonveg",
    },
    {
      id: 11,
      name: "🔥prawn Grill",
      img: "https://img.sanishtech.com/u/e6b1bb7694bcb95a5f8df887ca37d0e4.jpg",
      price: "₹350",
      category:"nonveg",
    },
    {
      id: 12,
      name: "🔥Veg Grill",
      img: "https://img.sanishtech.com/u/3fc6bbf15ab7270da775acea987ff133.jpg",
      price: "₹350",
      category:"veg",
      submenu: [
    "Paneer Grill",
    "Mushroom Grill",
    "Gobi Grill",
    "Vegetable Grill",
    "Cheese Grill",
    "Baby Corn Grill"
  ]
    }, 
    {
      id: 13,
      name: "🔥panneer Grill",
      img: "https://img.sanishtech.com/u/e9f93e9a239c0374ebeed91cd3d63087.jpg",
      price: "₹350",
      category:"veg",
    },
    {
      id: 14,
      name: "🔥baby corn Grill",
      img: "https://img.sanishtech.com/u/07e086affc69780369bb91ff7de85964.webp",
      price: "₹350",
      category:"veg",
    },
    {
      id: 15,
      name: "🍢 Non-Veg Tandoori",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
      price: "₹320",
      category:"nonveg",
       submenu: [
    "Chicken Tandoori",
    "Tandoori Chicken Wings",
    "Mutton Tandoori",
    "Fish Tandoori",
    "Prawn Tandoori",
    "Chicken Seekh Kebab"
  ]
    },
    {
      id: 16,
      name: "🍢 chicken Tandoori",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
      price: "₹320",
      category:"nonveg",
    },
    {
      id: 17,
      name: "🍢 fish Tandoori",
      img: "https://img.sanishtech.com/u/b6251565ecbea16ea642a1df6cb7e769.jpg",
      price: "₹320",
      category:"nonveg",
    },
    {
      id: 18,
      name: "🍢 Veg Tandoori",
      img: "https://img.sanishtech.com/u/3fc6bbf15ab7270da775acea987ff133.jpg",
      price: "₹320",
      category:"veg",
      submenu: [
    "Paneer Tandoori",
    "Mushroom Tandoori",
    "Gobi Tandoori",
    "Baby Corn Tandoori",
    "Veg Seekh Kebab",
    "Tandoori Vegetable Platter"
  ]

    },
     {
      id: 19,
      name: "🍢 Paneer Tandoori",
      img: "https://img.sanishtech.com/u/e9f93e9a239c0374ebeed91cd3d63087.jpg",
      price: "₹320",
      category:"veg",
     },
     {
      id: 20,
      name: "🍢 Mushroom Tandoori",
      img: "https://img.sanishtech.com/u/f1337d5c1a452670a26ad73ddc2bffe4.jpg",
      price: "₹320",
      category:"veg",
     },
     {
      id: 21,
      name: "🍕Veg Pizza",
      img: "https://img.sanishtech.com/u/9ae2fc75306beef0e72f603944f18152.jpg",
      price: "₹299",
      category:"veg",
       submenu: [
    "Margherita Pizza",
    "Farmhouse Pizza",
    "Paneer Tikka Pizza",
    "Veg Supreme Pizza",
    "Mushroom Pizza",
    "Cheese Burst Pizza"
  ]
    },
    {
      id: 22,
      name: "🍕Paneer Tikka  Pizza",
      img: "https://img.sanishtech.com/u/9ae2fc75306beef0e72f603944f18152.jpg",
      price: "₹299",
      category:"veg",
    },
    {
      id: 23,
      name: "🍕Cheese Burst Pizza",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      price: "₹299",
      category:"veg",
    },
    {
      id: 24,
      name: "🍕Non-Veg Pizza",
      img: "https://img.sanishtech.com/u/5686bc27196115b724c16874416ede01.jpg",
      price: "₹299",
      category:"nonveg",
       submenu: [
    "Chicken Pizza",
    "Chicken Tikka Pizza",
    "Pepper Chicken Pizza",
    "BBQ Chicken Pizza",
    "Fish Pizza",
    "Prawn Pizza"
  ]
    },
    {
      id: 25,
      name: "🍕Chicken  Pizza",
      img: "https://img.sanishtech.com/u/5686bc27196115b724c16874416ede01.jpg",
      price: "₹299",
      category:"nonveg",
    },
    {
      id: 26,
      name: "🍕BBQ Chicken  Pizza",
      img: "https://img.sanishtech.com/u/5686bc27196115b724c16874416ede01.jpg",
      price: "₹299",
      category:"nonveg",
    },
    {
      id: 27,
      name: "🍔Non-Veg Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      price: "₹199",
      category:"nonveg",
       submenu: [
    "Chicken Burger",
    "Chicken Cheese Burger",
    "Chicken Crispy Burger",
    "BBQ Chicken Burger",
    "Fish Burger",
    "Mutton Burger"
  ]
    },
    {
      id: 28,
      name: "🍔BBQ Chicken Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      price: "₹199",
      category:"nonveg",
    },
    {
      id: 29,
      name: "🍔Mutton Burger",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
      price: "₹199",
      category:"nonveg",
    },
    {
      id: 30,
      name: "🍔Veg Burger",
      img: "https://img.sanishtech.com/u/76a0f4b70fbb628e40cad76e9278911d.jpg",
      price: "₹199",
      category:"veg",
       submenu: [
    "Aloo Tikki Burger",
    "Paneer Burger",
    "Veg Cheese Burger",
    "Mushroom Burger",
    "Veg Crispy Burger",
    "Mexican Veg Burger"
  ]
    },
    {
      id: 31,
      name: "🍔 MushroomBurger",
      img: "https://img.sanishtech.com/u/76a0f4b70fbb628e40cad76e9278911d.jpg",
      price: "₹199",
      category:"veg",
    },
    {
      id: 32,
      name: "🍔 Mexican Veg Burger",
      img: "https://img.sanishtech.com/u/76a0f4b70fbb628e40cad76e9278911d.jpg",
      price: "₹199",
      category:"veg",
    },
    {
      id: 33,
      name: "🍜Non-Veg Noodles",
      img: "https://img.sanishtech.com/u/32abb93fafea92cd85cbfece2eb7826b.webp",
      price: "₹180",
      category:"nonveg",
       submenu: [
    "Chicken Hakka Noodles",
    "Chicken Schezwan Noodles",
    "Egg Noodles",
    "Chicken Singapore Noodles",
    "Prawn Noodles",
    "Mixed Non-Veg Noodles"
  ]
    },
    {
      id: 34,
      name: "🍜Chicken Hakka Noodles",
      img: "https://img.sanishtech.com/u/32abb93fafea92cd85cbfece2eb7826b.webp",
      price: "₹180",
      category:"nonveg",
    },
    {
      id: 35,
      name: "🍜Prawn Noodles",
      img: "https://img.sanishtech.com/u/adeff889894ba8392947bbd95c39b948.jpg",
      price: "₹180",
      category:"nonveg",
    },
    {
      id: 36,
      name: "🍜Veg Noodles",
      img: "https://img.sanishtech.com/u/d16eb2bead5a32c75481097179716083.webp",
      price: "₹180",
      category:"veg",
      submenu: [
    "Veg Hakka Noodles",
    "Schezwan Veg Noodles",
    "Paneer Noodles",
    "Mushroom Noodles",
    "Gobi Noodles",
    "Veg Singapore Noodles"
  ]
    },
    {
      id: 37,
      name: "🍜Veg Hakka Noodles",
      img: "https://img.sanishtech.com/u/d16eb2bead5a32c75481097179716083.webp",
      price: "₹180",
      category:"veg",
    },
     {
      id: 38,
      name: "🍜Schezwan Veg Noodles",
      img: "https://img.sanishtech.com/u/d16eb2bead5a32c75481097179716083.webp",
      price: "₹180",
      category:"veg",
    },
  {
    id: 39,
    name: "Veg Dosa",
    img: "https://img.sanishtech.com/u/ef60303c2466bec1b1efc347a89edd71.jpg",
    price: "₹79",
    category:"veg",
     submenu: [
    "Plain Dosa",
    "Masala Dosa",
    "Onion Dosa",
    "Ghee Roast",
    "Paneer Dosa",
    "Mushroom Dosa",
    "Cheese Dosa",
    "Rava Dosa"
  ]
  },
  {
    id: 40,
    name: "Plain Dosa",
    img: "https://img.sanishtech.com/u/ef60303c2466bec1b1efc347a89edd71.jpg",
    price: "₹79",
    category:"veg",
  },
  {
    id: 41,
    name: " Masala Dosa",
    img: "https://img.sanishtech.com/u/69bc0205bda9eb8a3ff6f5b1f48b0c7e.jpg",
    price: "₹79",
    category:"veg",
  },
  {
    id: 42,
    name: "Non-Veg Dosa",
    img: "https://img.sanishtech.com/u/3997cbd22fdc8e57983fea0a628c1707.jpg",
    price: "₹79",
    category:"nonveg",
     submenu: [
   "chicken dosa",
   "mutton dosa",
   "prawn dosa",
  ]
  },
  {
    id: 43,
    name: "chicken Dosa",
    img: "https://img.sanishtech.com/u/251dcc495d95fbf7a78e13ec2fbbe4be.jpg",
    price: "₹79",
    category:"nonveg",
  },
  {
    id: 44,
    name: "prawn dosa",
    img: "https://img.sanishtech.com/u/3997cbd22fdc8e57983fea0a628c1707.jpg",
    price: "₹79",
    category:"nonveg",
  },
  {
    id: 45,
    name: " Veg Parotta",
    img: "https://img.sanishtech.com/u/0b41a8792bfe949597609ead113b4d6e.jpg",
    price: "₹60",
    category:"veg",
     submenu: [
    "Plain Parotta",
    "Veg Kothu Parotta",
    "Mushroom Kothu Parotta",
    "Paneer Kothu Parotta",
    "Chilli Parotta",
    "Cheese Parotta",
    "Veg Stuffed Parotta"
  ]
  }, 
  {
    id: 46,
    name: " Plain Parotta",
    img: "https://img.sanishtech.com/u/0b41a8792bfe949597609ead113b4d6e.jpg",
    price: "₹60",
    category:"veg",
  },
   {
    id: 47,
    name: " Veg Kothu Parotta",
    img: "https://img.sanishtech.com/u/cac8903e0642d8228886b1bc24390b45.jpg",
    price: "₹60",
    category:"veg",
  },
  {
    id: 48,
    name: "Non-Veg Parotta",
    img: "https://img.sanishtech.com/u/80a79531a939fe7191e1c75109c8357c.jpg",
    price: "₹60",
    category:"nonveg",
    submenu: [
    "Chicken Kothu Parotta",
    "Egg Kothu Parotta",
    "Mutton Kothu Parotta",
    "Chicken Chilli Parotta",
    "Egg Parotta",
    "Keema Parotta",
    "Mixed Kothu Parotta"
  ]
  },
  {
    id: 49,
    name: "Chicken Kothu  Parotta",
    img: "https://img.sanishtech.com/u/80a79531a939fe7191e1c75109c8357c.jpg",
    price: "₹60",
    category:"nonveg",
  },
  {
    id: 50,
    name: "Egg Kothu Parotta",
    img: "https://img.sanishtech.com/u/cac8903e0642d8228886b1bc24390b45.jpg",
    price: "₹60",
    category:"nonveg",
  },
  {
    id: 51,
    name: "Non-Veg Fried Rice",
    img: "https://img.sanishtech.com/u/ab705071a1a27568c62adee0ec4f7931.jpg",
    price: "₹150",
    category:"nonveg",
    submenu: [
    "Chicken Fried Rice",
    "Mutton Fried Rice",
    "Egg Fried Rice",
    "Fish Fried Rice",
    "Prawn Fried Rice",
    "Schezwan Chicken Fried Rice"
  ]
  },
  {
    id: 52,
    name: "Chicken Fried Rice",
    img: "https://img.sanishtech.com/u/ab705071a1a27568c62adee0ec4f7931.jpg",
    price: "₹150",
    category:"nonveg",
  },
  {
    id: 53,
    name: "Egg Fried Rice",
    img: "https://img.sanishtech.com/u/ab705071a1a27568c62adee0ec4f7931.jpg",
    price: "₹150",
    category:"nonveg",
  },
  {
    id: 54,
    name: "Veg Fried Rice",
    img: "https://img.sanishtech.com/u/3a11cc8a9d9043567919480dc58ae22c.jpg",
    price: "₹150",
    category:"veg",
     submenu: [
    "Vegetable Fried Rice",
    "Mushroom Fried Rice",
    "Paneer Fried Rice",
    "Gobi Fried Rice",
    "Schezwan Veg Fried Rice"
  ]
  },
  {
    id: 55,
    name: "Vegetable Fried Rice",
    img: "https://img.sanishtech.com/u/3a11cc8a9d9043567919480dc58ae22c.jpg",
    price: "₹150",
    category:"veg",
  },
  {
    id: 56,
    name: "Mushroom Fried Rice",
    img: "https://img.sanishtech.com/u/b68f7a47cf2808f7398df500e73d5171.jpg",
    price: "₹150",
    category:"veg",
  },
  {
    id: 57,
    name: "Non-Veg Curry",
    img: "https://img.sanishtech.com/u/08f13340fcdf29805243da0b7e7c88c8.jpg",
    price: "₹280",
    category:"nonveg",
    submenu: [
    "Chicken Curry",
    "Mutton Curry",
    "Egg Curry",
    "Fish Curry",
    "Prawn Curry",
    "Mixed Non-Veg Curry"
  ]
  },
  {
    id: 58,
    name: "Chicken  Curry",
    img: "https://img.sanishtech.com/u/08f13340fcdf29805243da0b7e7c88c8.jpg",
    price: "₹280",
    category:"nonveg",
  },
  {
    id: 59,
    name: "Mutton Curry",
    img: "https://img.sanishtech.com/u/c495b7b3e3b7bfa0584d08064c25047e.jpg",
    price: "₹280",
    category:"nonveg",
  },
  {
    id: 60,
    name: "Veg Curry",
    img: "https://img.sanishtech.com/u/7ae4c70b797d6788790183945deb0d1e.jpg",
    price: "₹280",
    category:"veg",
    submenu: [
    "Veg Curry",
    "Paneer Curry",
    "Mushroom Curry",
    "Gobi Curry",
    "Schezwan Veg Curry"
  ]
  },
  {
    id: 61,
    name: " Mixed Veg Curry",
    img: "https://img.sanishtech.com/u/7ae4c70b797d6788790183945deb0d1e.jpg",
    price: "₹280",
    category:"veg",
  },
  {
    id: 62,
    name: "Paneer Curry",
    img: "https://img.sanishtech.com/u/7ae4c70b797d6788790183945deb0d1e.jpg",
    price: "₹280",
    category:"veg",
  },
  {
    id: 63,
    name: "Prawn Fry",
    img: "https://img.sanishtech.com/u/215882602871eed735ec7a43a8b2e6b3.jpg",
    price: "₹320",
    category:"nonveg",
    submenu: [
      "Prawn Fry",
      "Prawn Masala",
      "Prawn Curry"
    ]
  },
  {
    id: 64,
    name: "Non-Veg Salad",
    img: "https://img.sanishtech.com/u/02914d1d2a3ed822af5d3e26f27295df.jpg",
    price: "₹90",
    category:"nonveg",
    submenu: [
      "Chicken Salad",
      "Egg Salad",
      "Mutton Salad"
    ]
  },
   {
    id: 65,
    name: "Chicken Salad",
    img: "https://img.sanishtech.com/u/02914d1d2a3ed822af5d3e26f27295df.jpg",
    price: "₹90",
    category:"nonveg",
   },
   {
    id: 67,
    name: "Veg Salad",
    img: "https://img.sanishtech.com/u/02f2e2575916bcab8908b8ce211bedd7.jpg",
    price: "₹90",
    category:"veg",
    submenu: [
      "Veg Salad",
      "Paneer Salad",
      "Mushroom Salad"
    ]
  },
  {
    id: 68,
    name: "Paneer Salad",
    img: "https://img.sanishtech.com/u/02f2e2575916bcab8908b8ce211bedd7.jpg",
    price: "₹90",
    category:"veg",
  },
  {
    id: 69,
    name: "Ice Cream",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500",
    price: "₹120",
    category:"ice cream",
     submenu: [
    "Vanilla Ice Cream",
    "Chocolate Ice Cream",
    "Strawberry Ice Cream",
    "Butterscotch Ice Cream",
    "Black Currant Ice Cream",
    "Mango Ice Cream",
    "Pista Ice Cream",
    "Kulfi Ice Cream",
    "Choco Chip Ice Cream",
    "Cookies & Cream Ice Cream",
    "Caramel Ice Cream",
    "Tender Coconut Ice Cream",
    "Cassata Ice Cream",
    "Fruit Salad Ice Cream",
    "Chocolate Brownie Sundae"
  ]
  },
  {
    id: 70,
    name: "Fresh Juice",
    img: "https://img.sanishtech.com/u/21483ac96d5096fa62ecd6f8577ec633.jpg",
    price: "₹80",
    category:"juices",
  },
  {
    id: 71,
    name: "Filter Coffee",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
    price: "₹40",
    category:"coffee",
    submenu: [
    "Filter Coffee",
    "Black Coffee",
    "Cold Coffee",
    "Cappuccino",
    "Espresso",
    "Latte",
    "Mocha",
    "Caramel Coffee",
    "Vanilla Coffee",
    "Hazelnut Coffee",
    "Irish Coffee",
    "Chocolate Coffee",
    "Milk Coffee",
    "Instant Coffee",
    "Iced Coffee"
  ]
  },
  {
    id: 72,
    name: "Chocolate Cake",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
    price: "₹150",
    category:"cakes",
    submenu: [
    "Chocolate Truffle Cake",
    "Dark Chocolate Cake",
    "Chocolate Fudge Cake",
    "Chocolate Lava Cake",
    "Chocolate Brownie Cake",
    "Black Forest Cake",
    "Chocolate Chip Cake",
    "Chocolate Mousse Cake",
    "Chocolate Walnut Cake",
    "Chocolate Almond Cake",
    "Chocolate Oreo Cake",
    "Chocolate Cream Cake",
    "KitKat Chocolate Cake",
    "Chocolate Fantasy Cake",
    "Chocolate Birthday Cake"
  ]
  },
  {
    id: 73,
    name: "Veg Sandwich",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
    price: "₹120",
    category:"snacks",
    submenu: [
      "Veg Sandwich",
      "Paneer Sandwich",
      "Mushroom Sandwich"
    ]
  },
  {
    id: 74,
    name: "Veg Sandwich",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
    price: "₹120",
    category:"snacks",
  },
  {
    id: 75,
    name: "Paneer  Sandwich",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
    price: "₹120",
    category:"snacks",
  },
  {
    id: 76,
    name: "Non-Veg Sandwich",
    img: "https://img.sanishtech.com/u/7bac646219ae651c7c9917a9696b1d76.webp",
    price: "₹120",
    category:"snacks",
    submenu: [
      "Chicken Sandwich",
      "Egg Sandwich",
      "Mutton Sandwich"
    ]
  },
  {
    id: 77,
    name: "Chicken Sandwich",
    img: "https://img.sanishtech.com/u/7bac646219ae651c7c9917a9696b1d76.webp",
    price: "₹120",
    category:"snacks",
  },
  {
    id: 78,
    name: "Non-Veg Shawarma",
    img: "https://img.sanishtech.com/u/7ac4137d493681aeabb8c376f85dafc6.jpg",
    price: "₹180",
    category:"snacks",
    submenu: [
      "Chicken Shawarma",
      "Egg Shawarma",
      "Mutton Shawarma"
    ]
  },
  {
    id: 79,
    name: "Veg Shawarma",
    img: "https://img.sanishtech.com/u/ee2c2f7702439e4091b612334e0c822b.jpg",
    price: "₹180",
    category:"snacks",
    submenu: [
      "Veg Shawarma",
      "Paneer Shawarma",
      "Mushroom Shawarma"
    ]
  },
  {
    id: 80,
    name: "French Fries",
    img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500",
    price: "₹99",
    category:"snacks",
  },
  {
    id: 81,
    name: "Non-Veg Roll",
    img: "https://img.sanishtech.com/u/2a3dec3435a14a67b971f52d75464d1f.jpg",
    price: "₹99",
    category:"snacks",
    submenu: [
      "Chicken Roll",
      "Egg Roll",
      "Mutton Roll"
    ]
  },
  {
    id: 82,
    name: "Veg Roll",
    img: "https://img.sanishtech.com/u/de42dd89932a89db3545aaec2b33636b.jpg",
    price: "₹99",
    category:"snacks",
    submenu: [
      "Veg Roll",
      "Paneer Roll",
      "Mushroom Roll"
    ]
  },
  {
    id: 83,
    name: "Veg Pasta",
    img: "https://img.sanishtech.com/u/86bf821466be7b47c3584af5e2d53af4.jpg",
    price: "₹120",
    category:"veg",
    submenu: [
      "Veg Pasta",
      "Paneer Pasta",
      "Mushroom Pasta"
    ]
  },
  {
    id: 84,
    name: "Mushroom  Pasta",
    img: "https://img.sanishtech.com/u/86bf821466be7b47c3584af5e2d53af4.jpg",
    price: "₹120",
    category:"veg",
  },
  {
    id: 85,
    name: "Non-Veg Pasta",
    img: "https://img.sanishtech.com/u/00f14532aa6175de2b8b6dfdd95c88e6.jpg",
    price: "₹120",
    category:"nonveg",
    submenu: [
      "Chicken Pasta",
      "Egg Pasta",
      "Mutton Pasta"
    ]
  },
  {
    id: 86,
    name: "Chicken Pasta",
    img: "https://img.sanishtech.com/u/00f14532aa6175de2b8b6dfdd95c88e6.jpg",
    price: "₹120",
    category:"nonveg",
  },
  {
    id: 87,
    name: "Falooda",
    img: "https://img.sanishtech.com/u/c6da0a12d1704f98c7dd46315a79ba89.jpg",
    price: "₹150",
    category:"milkshake",
    submenu: [
      "Chocolate Falooda",
      "Vanilla Falooda",
      "Strawberry Falooda"
    ]
  },
  {
    id: 88,
    name: "Milkshake",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500",
    price: "₹140",
    category:"milkshake",
    submenu: [
     "Oreo Milkshake",
     "Vanilla Milkshake",
      "Chocolate Milkshake",
      "Strawberry Milkshake",
      "Mango Milkshake"
    ]
  },
  {
    id: 89,
    name: "Chicken 65",
    img: "https://img.sanishtech.com/u/f17f3dd62b76a938aee1f1b21936231d.jpg",
    price: "₹230",
    category:"nonveg",
    submenu: [
      "Chicken 65",
      "Egg 65",
      "Mutton 65"
    ]
  },
  {
    id: 90,
    name: "Fish Fry",
    img: "https://img.sanishtech.com/u/83cb40bc779e2403bca7992ad21c4908.jpg",
    price: "₹280",
    category:"nonveg",
    submenu: [
      "Fish Fry",
      "Prawn Fry",
      "Shrimp Fry"
    ]
  },
];

  const filteredFoods = foods.filter((food) => {
  const matchesSearch = food.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    category === "all" || food.category === category;

  return matchesSearch && matchesCategory;
});

  return (
  <div className="container">

    {/* Navbar */}
    <nav className="navbar">
      <div className="logo-section">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
          alt="logo"
          className="logo"
        />
        <h2>Sri Bannari Amman Mess</h2>
      </div>

      <div className="nav-links">
  <button onClick={() => window.scrollTo(0,0)}>
    Home
  </button>

  <button
    onClick={() =>
      document
        .querySelector(".category-buttons")
        ?.scrollIntoView({ behavior: "smooth" })
    }
  >
    Menu
  </button>

  <button
  onClick={() => navigate("/cart")}
>
  Add To Cart ({cartCount})
</button>

  <button
  onClick={() => navigate("/order")}
>
  Order Now
</button>
</div>
    </nav>
      <div className="hero">
        <img
           src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400"
           alt="Food Banner"
           className="food-banner"
         />

        <h3 className="cart-count">
          🛒 Cart Items: {cartCount}
        </h3>

        <p className="tagline">
          Fresh • Tasty • Fast Delivery
        </p>

        <button
  className="order-btn"
  onClick={() => navigate("/cart")}
>
  🛒 View Cart
</button>
      </div>

      <div className="menu-section">
        <h2>🔥 Popular Menu 🔥</h2>
       
        <input
           type="text"
           placeholder="🔍 Search Food..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
           className="search-box"
          />
          <div className="category-buttons">
  <button onClick={() => setCategory("all")}>All</button>
  <button onClick={() => setCategory("veg")}>Veg</button>
  <button onClick={() => setCategory("nonveg")}>Non Veg</button>
  <button onClick={() => setCategory("snacks")}>Snacks</button>
  <button onClick={() => setCategory("juices")}>Juices</button>
  <button onClick={() => setCategory("ice cream")}>Ice Cream</button>
  <button onClick={() => setCategory("coffee")}>Coffee</button>
  <button onClick={() => setCategory("cakes")}>Cakes</button>
  <button onClick={() => setCategory("milkshake")}>Milkshake</button>
</div>

        

        <Swiper
  modules={[Autoplay]}
  autoplay={{ delay: 2500 }}
  loop={true}
  spaceBetween={20}
  breakpoints={{
    320: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  }}
>
          {filteredFoods.map((food) => (
            <SwiperSlide key={food.id}>
              <div className="food-card">
                <img src={food.img} alt={food.name} />

                <h3
                   onClick={() =>
                    setSelectedMenu(
                      selectedMenu === food.id ? null : food.id
                  )
                }
                style={{ cursor: "pointer" }}
              >
                {food.name}
              </h3>  
              <span className={`badge ${food.category}`}>
  {food.category.toUpperCase()}
</span>

                <p>{food.price}</p>
                {selectedMenu === food.id &&
                 food.submenu && (
                 <div className="submenu">
                 {food.submenu.map((item) => (
  <p key={item}>
    ✅ {item}
  </p>
))}
           </div>
         )}

                <button
  className="cart-btn animate-cart"
  onClick={() => addToCart(food)}
>
  🛒 Add To Cart
</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="contact-section">
        <h2>📍 Contact Us</h2>

        <p>🏠 Sri Bannari Amman Mess, Gopichettipalayam</p>

        <p>📞 Phone: 9999900000</p>
        <p>🕒 Open: 7:00 AM - 11:00 PM</p>

        <p>🍽️ Fresh Food • Best Quality • Fast Service</p>
        <p>🚚 Free Delivery Above ₹500</p>
        <p>⚡ Delivery Within 30 Minutes</p>
      </div>
    </div>
  );
}

export default App;