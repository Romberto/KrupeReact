import React, { useState } from "react";

import nut from "../assets/images/nut_min..jpeg";
import redLentil from "../assets/images/red_mini..jpg";
import greenLentil from "../assets/images/chechevica_green_mini..jpg";
import pea from "../assets/images/goroh_mini..jpg";
import millet from "../assets/images/pshenovs_mini..png";
import barley from "../assets/images/yachnevaya-krupa_mini..jpg";
import pearlBarley from "../assets/images/perlovka_mini..jpg";

const products = [
  {
    id: 1,
    title: "Нут",
    img: nut,
    text:
      "Крупа нут — пищевой продукт из сушёных семян. Богата белком, клетчаткой, минералами и витаминами группы B.",
  },
  {
    id: 2,
    title: "Чечевица красная",
    img: redLentil,
    text:
      "Красная чечевица быстро готовится, богата белком и железом. Отлична для супов и пюре.",
  },
  {
    id: 3,
    title: "Чечевица зелёная",
    img: greenLentil,
    text:
      "Зелёная чечевица содержит клетчатку и растительный белок, идеально подходит для салатов.",
  },
  {
    id: 4,
    title: "Горох целый шлифованный",
    img: pea,
    text:
      "Горох богат белком и витаминами группы B, используется в супах и пюре.",
  },
  {
    id: 5,
    title: "Пшено шлифованное",
    img: millet,
    text:
      "Пшено — лёгкая и питательная крупа, содержит магний, железо и антиоксиданты.",
  },
  {
    id: 6,
    title: "Крупа ячневая",
    img: barley,
    text:
      "Ячневая крупа богата бета-глюканом и способствует здоровому пищеварению.",
  },
  {
    id: 7,
    title: "Крупа перловая",
    img: pearlBarley,
    text:
      "Перловка — питательная крупа с низким гликемическим индексом.",
  },
];

export const Products: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section
      id="product"
      className="container mx-auto px-4 py-10"
    >
      <h2 className="text-center text-3xl md:text-5xl font-bold mb-8">
        Продукция
      </h2>

      <div className="space-y-4">
        {products.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div
              key={item.id}
              className="border rounded-xl overflow-hidden shadow-sm bg-white"
            >
              {/* Header */}
              <button
                onClick={() =>
                  setOpenId(isOpen ? null : item.id)
                }
                className="w-full flex justify-between items-center px-5 py-4 text-left text-lg font-semibold uppercase bg-gray-100 hover:bg-gray-200 transition"
              >
                {item.title}
                <span
                  className={`transform transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Content */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="p-5 flex flex-col lg:flex-row gap-6 items-center">
                    <div className="lg:w-2/3 text-sm md:text-base space-y-3">
                      <p>{item.text}</p>
                      <p className="font-semibold text-center lg:text-left">
                        Упаковка:
                        <br />
                        5кг, 10кг, 25кг, 30кг, 40кг, 50кг
                      </p>
                    </div>

                    <div className="lg:w-1/3 w-full">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full rounded-lg object-cover shadow-md"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
