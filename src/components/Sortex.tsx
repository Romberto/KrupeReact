
import React from "react";

// Images
import img1 from "../assets/images/IMG_9733..jpg";
import img2 from "../assets/images/IMG_9735..jpg";
import img3 from "../assets/images/IMG_9737..jpg";
import img4 from "../assets/images/IMG_9740..jpg";
import img5 from "../assets/images/IMG_9741..jpg";
import img6 from "../assets/images/IMG_9744..jpg";

export const Sortex: React.FC = () => {
  return (
    <section
      id="sortex"
      className="container mx-auto px-4 py-10 text-sm lg:text-base"
    >
      <h2 className="text-center text-3xl lg:text-5xl font-bold mb-10">
        Sortex
      </h2>

      {/* BLOCK 1 */}
      <div className="flex flex-col lg:flex-row items-center gap-6 mb-6">
        <div className="lg:w-7/12 flex flex-col gap-4">
          <p>
            Технология очистки Sortex — это передовая система автоматической
            сортировки и очистки различных сельскохозяйственных продуктов. Она
            использует специальный сортировщик Sortex, оснащенный оптическими
            сенсорами и системой компьютерного зрения.
          </p>
          <p>
            Процесс начинается с подачи сырья на конвейер, где оно проходит
            предварительную очистку от крупных примесей, таких как камни,
            палки и металлические частицы, после чего направляется к
            сортировщику Sortex.
          </p>
        </div>

        <div className="lg:w-5/12 flex justify-center">
          <img
            src={img1}
            alt="Sortex"
            className="max-h-60 object-cover rounded-lg shadow-md"
          />
        </div>
      </div>

      {/* TEXT */}
      <p className="mb-6">
        Система Sortex использует оптическое сканирование и анализ для
        обнаружения нежелательных примесей: семян других растений, зерен
        плесени, дефектных зерен, а также камней, стекла и металлических
        частиц. При обнаружении таких элементов система мгновенно активирует
        механизмы удаления.
      </p>

      {/* IMAGE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[img2, img3, img4, img5].map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Sortex"
            className="h-48 w-full object-cover rounded-lg shadow-sm"
          />
        ))}
      </div>

      {/* TEXT */}
      <p className="mb-6">
        Оптические сенсоры в системе Sortex обеспечивают высокую точность
        обнаружения и сортировки, основываясь на параметрах формы, размера,
        цвета и оптических характеристик каждого элемента.
      </p>

      {/* BLOCK 2 */}
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="lg:w-5/12 flex justify-center">
          <img
            src={img6}
            alt="Sortex"
            className="max-h-60 object-cover rounded-lg shadow-md"
          />
        </div>

        <div className="lg:w-7/12 flex flex-col gap-4">
          <p>
            Эта технология позволяет значительно увеличить
            производительность и эффективность процесса очистки, обеспечивая
            высокий уровень чистоты и качества конечного продукта.
          </p>
          <p>
            Sortex применяется при обработке различных
            сельскохозяйственных культур — зерновых, орехов, семян, специй и
            других, отвечая требованиям современных стандартов качества и
            безопасности.
          </p>
        </div>
      </div>
    </section>
  );
};
