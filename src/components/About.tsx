import React from "react";
import { motion } from "framer-motion";

// Images
import img1 from "../assets/images/1..svg";
import img2 from "../assets/images/2..svg";
import img5 from "../assets/images/5..svg";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="container mx-auto px-4 py-8 text-sm lg:text-base mb-2"
    >
      <h2 className="text-center text-3xl lg:text-5xl font-bold mb-10">
        О компании
      </h2>

      {/* BLOCK 1 */}
      <motion.div
        className="relative flex flex-col md:flex-row items-center gap-6 bg-gray-200 p-6 mb-6 overflow-hidden"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* IMAGE */}
        <div
          className="
            absolute inset-0 flex items-center justify-center
            opacity-20
            md:static md:opacity-100 md:w-1/3
            pointer-events-none
          "
        >
          <img src={img1} alt="about" className="max-h-64 md:max-h-none" />
        </div>

        {/* TEXT */}
        <div className="relative z-10 md:w-2/3 flex flex-col gap-4 text-center md:text-left">
          <p>
            Высушим, подработаем, очистим, отсортируем, откалибруем, раздробим и
            расплющим Ваше сельскохозяйственное сырье
          </p>
          <p>
            Работаем с зерновыми, бобовыми, зернобобовыми, масличными культурами и
            посевным материалом.
          </p>
          <p>
            С помощью мощного и современного фотосепаратора и опытного технолога
            добьемся чистоты Вашей готовой продукции 99%.
          </p>
        </div>
      </motion.div>

      {/* BLOCK 2 */}
      <motion.div
        className="relative flex flex-col md:flex-row-reverse items-center gap-6 bg-gray-100 p-6 mb-6 overflow-hidden"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* IMAGE */}
        <div
          className="
            absolute inset-0 flex items-center justify-center
            opacity-20
            md:static md:opacity-100 md:w-1/3
            pointer-events-none
          "
        >
          <img src={img2} alt="about" className="max-h-64 md:max-h-none" />
        </div>

        {/* TEXT */}
        <div className="relative z-10 md:w-2/3 flex flex-col gap-4 text-center md:text-left">
          <p>
            Расфасуем Вашу готовую продукцию в бигбеги или полипропиленовые мешки
            от 5 до 50 кг.
          </p>
          <p>
            Оперативно разгрузим Ваше сырье и погрузим фасованную готовую
            продукцию.
          </p>
          <p>
            Обеспечим хранение Вашего сырья и готовой продукции на сухом складе.
          </p>
        </div>
      </motion.div>

      {/* BLOCK 3 */}
      <motion.div
        className="relative flex flex-col md:flex-row items-center gap-6 bg-gray-200 p-6 overflow-hidden"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* IMAGE */}
        <div
          className="
            absolute inset-0 flex items-center justify-center
            opacity-20
            md:static md:opacity-100 md:w-1/3
            pointer-events-none
          "
        >
          <img src={img5} alt="about" className="max-h-64 md:max-h-none" />
        </div>

        {/* TEXT */}
        <div className="relative z-10 md:w-2/3 flex flex-col gap-4 text-center md:text-left">
          <p>
            Удобная транспортная развязка и новое дорожное покрытие до ворот
            нашего производства.
          </p>
          <p>
            Демократичная и гибкая ценовая политика — мы идем навстречу каждому
            клиенту.
          </p>
          <p>
            Посодействуем в поиске, закупке и транспортировке сырья и произведем
            из него фасованную готовую продукцию.
          </p>
        </div>
      </motion.div>
    </section>
  );
};
