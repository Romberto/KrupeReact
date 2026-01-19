import React from "react";

// Images
import whatsapp from "../assets/images/whichapp_7097..png";
import mail from "../assets/images/Mail_31108..png";
import { YandexMap } from "./YandexMap";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 mt-16">
      <section
        id="contacts"
        className="container mx-auto px-4 py-10 text-sm lg:text-base"
      >
        <h2 className="text-center text-3xl lg:text-5xl font-bold mb-10">
          Контакты
        </h2>

        {/* CONTACTS BLOCK */}
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-between mb-10">
          
          {/* TEXT INFO */}
          <div className="lg:w-1/2 flex flex-col gap-4">
            <p>
              413141, РОССИЯ, Саратовская обл., Энгельсский р-н,
              п. Новопушкинское, ул. Заводская, дом 20.
            </p>

            <p>
              Коммерческий отдел:{" "}
              <a
                href="tel:+79372202588"
                className="font-semibold text-blue-600 hover:underline"
              >
                +7&nbsp;937&nbsp;220-25-88
              </a>
            </p>

            {/* SOCIAL */}
            <div className="flex gap-6 items-center">
              <a href="whatsapp://send/?phone=+79372202588">
                <img
                  src={whatsapp}
                  alt="WhatsApp"
                  className="w-10 h-10 hover:scale-110 transition-transform"
                />
              </a>
              <a href="mailto:businessparity@mail.ru">
                <img
                  src={mail}
                  alt="Mail"
                  className="w-10 h-10 hover:scale-110 transition-transform"
                />
              </a>
            </div>

            {/* DOCUMENTS */}
            <p>
              Карта партнёра для расчётов <strong>с НДС</strong>:
              <br />
              <a
                href="/img/cart_partner.pdf"
                download
                className="text-blue-600 hover:underline"
              >
                скачать карту партнёра
              </a>
            </p>

            <p>
              Карта партнёра для расчётов <strong>без НДС</strong>:
              <br />
              <a
                href="/img/tehnologiya-plus_cart_partner.pdf"
                download
                className="text-blue-600 hover:underline"
              >
                скачать карту партнёра
              </a>
            </p>
          </div>

          {/* MAP */}
          <div className="lg:w-1/2 w-full h-80 lg:h-80 rounded-xl overflow-hidden shadow-md">
            <YandexMap/>
            <a
        href="https://yandex.ru/maps/?rtext=~51.370180,46.121243"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full text-center px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition"
      >
        🚗 Проложить маршрут
      </a>
          </div>
        </div>
            <div
              id="map"
              className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600"
            >
              Карта
            </div>


        {/* NAV BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 pt-6 border-t">
          <a
            onClick={scrollToTop}
            className="px-6 py-2 rounded-lg bg-white border hover:bg-gray-100 transition"
          >
            Наверх
          </a>
        </div>
      </section>
    </footer>
  );
};
