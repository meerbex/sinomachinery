import {
  Search,
  Instagram,
  MapPin,
  Phone,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  X,
  ArrowUp,
} from "lucide-react";
import { useState } from "react";

// Header Component
const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Bar */}
        <div className="py-3 border-b border-gray-100">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1 text-red-800">
              <span>Главная</span>
              <span className="text-gray-400">|</span>
              <span>Спецтехника</span>
              <span className="text-gray-400">|</span>
              <span>Погрузчики</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-900">Погрузчик XCMG LW300FN</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-16 h-10 bg-red-800 rounded flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">SM</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    Sino Machinery
                  </div>
                  <div className="text-sm text-red-800">
                    Ваш надежный партнер
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="ml-12 hidden lg:flex items-center space-x-8">
                <a
                  href="#"
                  className="text-red-800 font-medium hover:text-red-600"
                >
                  Спецтехника
                </a>
                <a href="#" className="text-gray-900 hover:text-red-800">
                  Лизинг
                </a>
                <a href="#" className="text-gray-900 hover:text-red-800">
                  Контакты
                </a>
                <a href="#" className="text-gray-900 hover:text-red-800">
                  О компании
                </a>
                <a href="#" className="text-gray-900 hover:text-red-800">
                  О сервисе
                </a>
                <a href="#" className="text-gray-900 hover:text-red-800">
                  Партнеры
                </a>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Social Icons */}
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-red-800">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-red-800">
                  <Instagram className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-red-800">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center">
                <div className="w-5 h-5 bg-red-800 rounded-full flex items-center justify-center mr-2">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                <div className="text-red-800 font-bold text-sm">
                  +996 990 555 620
                </div>
                <ChevronDown className="w-4 h-4 text-red-800 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Product Gallery Component
const ProductGallery = () => {
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    "https://cdn.builder.io/api/v1/image/assets/TEMP/158bdd9c3c2aefa8fd357be7d0a741a1a1dbead5",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/458f07ac246ec5518475daf5196f5dfed7ed2d6a",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/c0270fd962f03ebfac8e886e2f22b13f3c6f1988",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/c4c62b077d9265cdb79d07c0b93ef121114a9c10",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/a29afe05d13604558741cfefb63ccee67f1a1ecd",
  ];

  return (
    <div className="space-y-5">
      {/* Main Image */}
      <div className="relative">
        <div className="aspect-[590/372] bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={images[selectedImage]}
            alt="Погрузчик XCMG LW300FN"
            className="w-full h-full object-cover"
          />
        </div>
        {/* XCMG Logo */}
        <div className="absolute bottom-6 left-6">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/9f817e2b40e23ec3c3119c08d299b970b9ff2b06"
            alt="XCMG"
            className="h-5"
          />
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="flex space-x-5 px-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`w-24 h-16 rounded overflow-hidden border-2 transition-colors ${
              selectedImage === index ? "border-red-800" : "border-gray-200"
            }`}
          >
            <img
              src={image}
              alt={`Погрузчик XCMG LW300FN ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

// Product Specs Component
const ProductSpecs = () => {
  const specs = [
    { label: "Грузоподъемность", value: "3 000 кг" },
    { label: "Эксплуатационная масса", value: "10 100 кг" },
    { label: "Объем ковша", value: "1.8 куб.м." },
    { label: "Двигатель", value: "Weichai-Steyr (Австрия)" },
    { label: "Управление", value: "РЫЧАЖНОЕ" },
    { label: "Высота выгрузки", value: "3 метра" },
    { label: "Макс.усилие ковша", value: "130 кН" },
    { label: "Мин. радиус поворода", value: "5155 мм" },
    { label: "Дальность выгрузки", value: "1010 мм" },
    { label: "Заправочная емкость гидравлики", value: "170 л" },
    { label: "Гидравлические шланги", value: "Continental" },
    { label: "Шины", value: "17,5–25 (12-слоев)" },
    { label: "Габариты (Д×Ш×В)", value: "7050 х 2482 х 3118 мм" },
  ];

  return (
    <div className="space-y-2">
      {specs.map((spec, index) => (
        <div
          key={index}
          className="flex justify-between items-end w-full relative py-1"
        >
          <div
            className="absolute bottom-3 left-0 right-0 h-px"
            style={{ borderBottom: "1px dashed #666" }}
          ></div>
          <div className="bg-white px-2 text-sm text-gray-600 relative z-10">
            {spec.label}
          </div>
          <div className="bg-white px-2 text-sm font-semibold text-gray-900 relative z-10">
            {spec.value}
          </div>
        </div>
      ))}
    </div>
  );
};

// Chat Widget Component
const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Bubble */}
      {isOpen && (
        <div className="mb-4 relative">
          <div className="bg-white border-2 border-red-500 rounded-2xl p-4 w-80 shadow-lg">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/68bd3ccecf6a95f11eca0a85849f0c1186a7bd24"
                  alt="Manager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm text-gray-900">
                  Темирбек Ернар
                </div>
                <div className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Здравствуйте, Вас приветствует менеджер Sino Machinery, по
                  какому вопросу могу помочь Вам?
                </div>
              </div>
            </div>
          </div>
          {/* Arrow */}
          <div className="absolute -bottom-1 right-6 w-3 h-3 bg-white border-r-2 border-b-2 border-red-500 transform rotate-45"></div>
        </div>
      )}

      {/* Chat Button */}
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20"></div>

        {/* Main Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="border-t-4 border-red-800">
        <div className="max-w-5xl mx-auto py-16 px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Questions Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold">Вопросы специалисту</h3>
              <p className="text-sm text-gray-300 opacity-80 leading-relaxed">
                Наш специалист ответит на ваши любые вопросы, порекомендует тот
                или иной продукт
              </p>
              <button className="px-6 py-3 border-2 border-white rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors">
                Задать вопрос
              </button>
            </div>

            {/* Buyers Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold">Покупателям</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="ml-3">
                    <div className="text-orange-400 text-sm">Спецтехника</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Запчасти</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Лизинг</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
              </div>
            </div>

            {/* Service Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold">Сервис</h3>
              <div className="flex items-center opacity-80">
                <div className="ml-3">
                  <div className="text-white text-sm">О сервисе</div>
                </div>
                <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
              </div>
            </div>

            {/* Company Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold">Компания</h3>
              <div className="space-y-2">
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">О компании</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Партнеры</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Блог</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Контакты</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-orange-400 ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-800">
        <div className="max-w-5xl mx-auto py-8 px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
            {/* Logo and Info */}
            <div className="flex items-center">
              <div className="w-16 h-10 bg-red-800 rounded flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">SM</span>
              </div>
              <div>
                <div className="text-sm font-bold">Sino Machinery</div>
                <div className="text-xs text-gray-400">
                  Ваш надежный партнер
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              {/* Phone */}
              <div>
                <h4 className="text-gray-400 mb-2">Телефон:</h4>
                <div className="space-y-1">
                  <div className="font-semibold">+996 990 555 620</div>
                  <div className="font-semibold">+996 999 336 996</div>
                  <div className="font-semibold">+996 709 622 151</div>
                </div>
              </div>

              {/* Address */}
              <div>
                <h4 className="text-gray-400 mb-2">Адрес:</h4>
                <div className="text-sm">Бишкек,Фрунзе 7(район Киркома)</div>
              </div>

              {/* Email */}
              <div>
                <h4 className="text-gray-400 mb-2">Эл. почта:</h4>
                <div className="text-sm underline">
                  sinomachinerykg@gmail.com
                </div>
                <div className="flex items-center space-x-2 mt-4">
                  <div className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-700 border-t border-gray-600">
        <div className="max-w-5xl mx-auto py-3 px-4">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <div>© Sino Machinery 2024г. All rights reserved</div>
            <div className="flex items-center">
              <span>Создание сайта</span>
              <div className="ml-2 w-12 h-6 bg-gray-600 rounded flex items-center justify-center">
                <span className="text-xs">SM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main ProductDetail Component
const ProductDetail = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />

      {/* Main Content */}
      <main className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Product Detail Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Gallery */}
            <div>
              <ProductGallery />
            </div>

            {/* Right Column - Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-6">
                  Погрузчик XCMG LW300FN
                </h1>

                {/* Specifications */}
                <ProductSpecs />

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <button className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-red-800 border-2 border-white rounded-full transition-colors hover:bg-red-600">
                    Узнать подробнее
                  </button>
                  <button className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-red-800 border-2 border-white rounded-full transition-colors hover:bg-red-600">
                    Получить консультацию
                  </button>
                  <button className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-red-800 border-2 border-white rounded-full transition-colors hover:bg-red-600">
                    Узнать о рассрочке, лизинге
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Description Tab */}
          <div className="border border-gray-200 rounded-lg mb-12">
            {/* Tab Header */}
            <div className="bg-red-800 text-white text-center py-3 rounded-t-lg">
              <span className="text-sm font-medium">Описание</span>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              <div className="max-w-4xl mx-auto">
                <p className="text-sm text-gray-900 leading-relaxed">
                  Фронтальный погрузчик XCMG LW300FN – относится к типу
                  одноковшовых погрузчиков. Широкий ковш способен захватывать
                  сыпучие материалы из отвалов и высыпать их, например, в кузов
                  грузовика, с высоты почти три метра. Этот же ковш можно
                  использовать для срезания слоя грунта или, до некоторой
                  степени, в качестве бульдозерного отвала. Захват груза
                  происходит при движениях машины ковшом вперед.
                </p>
              </div>
            </div>
          </div>

          {/* Similar Models Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Похожие модели
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Product Card 1 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-[4/3] bg-gray-100">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/03c94275fef2284f4dd8c6f776a9f15b38142ee7"
                      alt="Погрузчик XCMG LW300KN"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Badges */}
                  <div className="absolute top-3 left-3 space-y-2">
                    <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">★</span>
                    </div>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">✓</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-center space-y-1 mb-3">
                    <div className="font-semibold text-gray-900 text-sm">
                      Погрузчик
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      XCMG
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      LW300KN
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-500 mb-3">
                    <div>Не</div>
                    <div>указана</div>
                  </div>
                  <div className="flex justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/7a39057e6fe017bbeb7ee07a4319a452bbc14f4c"
                      alt="XCMG"
                      className="h-4"
                    />
                  </div>
                </div>
              </div>

              {/* Product Card 2 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-[4/3] bg-gray-100">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/373377ce6136ce307d043cf829d5eb98cdf62df4"
                      alt="Погрузчик XCMG LW500FN"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-3 left-3 space-y-2">
                    <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">★</span>
                    </div>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">✓</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-center space-y-1 mb-3">
                    <div className="font-semibold text-gray-900 text-sm">
                      Погрузчик
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      XCMG
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      LW500FN
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-500 mb-3">
                    <div>Не</div>
                    <div>указана</div>
                  </div>
                  <div className="flex justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/7a39057e6fe017bbeb7ee07a4319a452bbc14f4c"
                      alt="XCMG"
                      className="h-4"
                    />
                  </div>
                </div>
              </div>

              {/* Product Card 3 */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-[4/3] bg-gray-100">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/74d2d8750d4df55bfd145589e31723fa0d59e279"
                      alt="Фронтальный погрузчик XCMG ZL50GN"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-3 left-3 space-y-2">
                    <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">★</span>
                    </div>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">✓</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-center space-y-1 mb-3">
                    <div className="font-semibold text-gray-900 text-sm">
                      Фронтальный
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      погрузчик
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      XCMG
                    </div>
                    <div className="font-semibold text-gray-900 text-sm">
                      ZL50GN
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-500 mb-3">
                    <div>Не</div>
                    <div>указана</div>
                  </div>
                  <div className="flex justify-center">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/7a39057e6fe017bbeb7ee07a4319a452bbc14f4c"
                      alt="XCMG"
                      className="h-4"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 w-12 h-12 bg-red-800 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-colors transform -rotate-90"
      >
        <ArrowUp className="w-6 h-6" />
      </button>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default ProductDetail;
