import { useState } from "react";
import logo from "../assets/images/logo.png";
import whatsapp from "../assets/images/whichapp_7097..png";
import mail from "../assets/images/Mail_31108..png";
import phone from "../assets/images/Phone_31105..png";

export const Header = () => {
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMenu, setPopupMenu] = useState(false);

  return (
    <header className="bg-gray-700">
      {/* Popup Menu */}
      {popupMenu && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setPopupMenu(false)}
          />

          {/* Bottom Sheet Menu */}
          <nav
            className="
      absolute bottom-0 left-0 right-0
      bg-gray-900 text-white
      rounded-t-2xl
      p-6
      animate-slideUp
    "
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Меню</h3>
              <button
                onClick={() => setPopupMenu(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            {/* Links */}
            <ul className="flex flex-col space-y-4 text-base">
              {[
                { href: "#about", label: "О компании" },
                { href: "#product", label: "Продукция" },
                { href: "#contacts", label: "Контакты" },
                { href: "#sortex", label: "Sortex" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setPopupMenu(false)}
                    className="
                block w-full
                px-4 py-3
                rounded-xl
                bg-gray-800
                hover:bg-blue-600
                transition
              "
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="my-6 h-px bg-gray-700" />

            {/* Contacts */}
            <div className="flex justify-center space-x-6">
              <a href="whatsapp://send/?phone=+79372202588">
                <img
                  src={whatsapp}
                  alt="whatsapp"
                  className="w-7 opacity-80 hover:opacity-100"
                />
              </a>
              <a onClick={() => setPopupMenu(false)}>
                <img
                  src={mail}
                  alt="mail"
                  className="w-7 opacity-80 hover:opacity-100"
                />
              </a>
              <a href="tel:+79372202588">
                <img
                  src={phone}
                  alt="phone"
                  className="w-7 opacity-80 hover:opacity-100"
                />
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Popup */}
      {popupVisible && (
        <div className="fixed inset-0 z-50 flex items-start justify-center">
          <div
            className="absolute inset-0 bg-gray-400/50 backdrop-blur-sm"
            onClick={() => setPopupVisible(false)}
          ></div>
          <div className="relative mt-12 w-80 bg-white rounded border border-gray-600 p-4">
            <h2 className="text-center text-primary text-lg mb-2">
              Напишите нам
            </h2>
            <form id="myform" className="space-y-2">
              <fieldset className="flex flex-col gap-2">
                <label className="flex flex-col text-sm">
                  Ваше имя:
                  <input
                    type="text"
                    name="name"
                    className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>
                <label className="flex flex-col text-sm">
                  E-mail:
                  <input
                    type="email"
                    name="email"
                    className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>
                <label className="flex flex-col text-sm">
                  Номер телефона:
                  <input
                    required={true}
                    pattern="^[0-9]{10}$"
                    type="tel"
                    name="phone"
                    className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>
                <label className="flex flex-col text-sm">
                  Сообщение:
                  <textarea
                    rows={7}
                    name="message"
                    className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  ></textarea>
                </label>
                <input
                  type="submit"
                  value="Отправить сообщение"
                  className="bg-blue-600 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-700"
                />
              </fieldset>
            </form>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="container mx-auto px-4 py-2 flex flex-wrap items-center justify-between">
        <a href="#" className="flex items-center text-white text-2xl font-bold">
          <img src={logo} alt="Logo" width={50} height={50} className="mr-2" />
          Крупофф
        </a>

        {/* Hamburger */}
        <button
          className="block md:hidden text-white"
          onClick={() => setPopupMenu(!popupMenu)}
        >
          <span className="material-icons">menu</span>
        </button>

        {/* Links */}
        <ul className="hidden md:flex space-x-4 text-white text-sm">
          <li>
            <a href="#about" className="hover:text-blue-400">
              О компании
            </a>
          </li>
          <li>
            <a href="#product" className="hover:text-blue-400">
              Продукция
            </a>
          </li>
          <li>
            <a href="#contacts" className="hover:text-blue-400">
              Контакты
            </a>
          </li>
          <li>
            <a href="./two.html" className="hover:text-blue-400">
              Sortex
            </a>
          </li>
          <li>
            <a href="whatsapp://send/?phone=+79372202588">
              <img src={whatsapp} alt="whatsapp" className="w-6" />
            </a>
          </li>
          <li>
            <a onClick={() => setPopupVisible(!popupVisible)}>
              <img src={mail} alt="mail" className="w-6" />
            </a>
          </li>
          <li>
            <a href="tel:+79372202588">
              <img src={phone} alt="phone" className="w-6" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
