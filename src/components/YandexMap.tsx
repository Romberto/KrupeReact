import React from "react";

export const YandexMap: React.FC = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="w-full h-64 lg:h-80 rounded-xl overflow-hidden shadow-md">
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A70d28a9c3b112137d9caed34310a42e83d35d9f0eaa5418d20a4caaa62aa7390&amp;source=constructor"
          width="100%"
          height="100%"
          loading="lazy"
          title="Карта"
        />
      </div>

      
    </div>
  );
};
