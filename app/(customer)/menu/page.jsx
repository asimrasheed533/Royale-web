import React from "react";
import "@/style/menu.scss";
import PageBanner from "@/components/PageBanner";
import Image from "next/image";
const dummyDeals = [
  {
    name: "Brekkie BBQ Burger",
    price: "Rs: 15.22",
    description:
      "Pulled Pork, Beer Braised Brisket, & Quarter Rack of Ribs served with your choice of side.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Spicy Chicken Wrap",
    price: "Rs: 12.50",
    description:
      "Grilled spicy chicken, lettuce, tomato, and ranch wrapped in a soft tortilla.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
  {
    name: "Vegan Delight Bowl",
    price: "Rs: 10.00",
    description: "Quinoa, roasted veggies, chickpeas, and tahini dressing.",
    img: "https://res.cloudinary.com/dsxbqyjwo/image/upload/v1734660373/image_2119_owrjjp.png",
  },
];
export default function Menu() {
  return (
    <>
      <PageBanner title="Our Menu Restaurant" />
      <div className="deal__container">
        {dummyDeals.map((deal, idx) => (
          <DealCard key={idx} {...deal} />
        ))}
      </div>
    </>
  );
}

function DealCard({ name, price, description, img }) {
  return (
    <div className="deal__card">
      <Image
        className="deal__card__img"
        width={400}
        height={100}
        src={img}
        alt="food"
      />

      <div className="deal__card__text">
        <div className="deal__card__text__row">
          <div className="deal__card__text__name">{name}</div>
          <div className="deal__card__text__price">{price}</div>
        </div>
        <div className="deal__card__des">{description}</div>
        <div className="deal__card__button">
          <button className="deal__card__button__btn">Order Now</button>
        </div>
      </div>
    </div>
  );
}
