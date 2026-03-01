import { Search, Instagram, MapPin, Phone, ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Bar */}
        <div className="py-3 border-b border-gray-100">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1 text-brand-red">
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
                <div className="w-16 h-10 bg-brand-red rounded flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">SM</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    Sino Machinery
                  </div>
                  <div className="text-sm text-brand-red">
                    Ваш надежный партнер
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="ml-12 hidden lg:flex items-center space-x-8">
                <a
                  href="#"
                  className="text-brand-red font-medium hover:text-brand-red-light"
                >
                  Спецтехника
                </a>
                <a href="#" className="text-gray-900 hover:text-brand-red">
                  Лизинг
                </a>
                <a href="#" className="text-gray-900 hover:text-brand-red">
                  Контакты
                </a>
                <a href="#" className="text-gray-900 hover:text-brand-red">
                  О компании
                </a>
                <a href="#" className="text-gray-900 hover:text-brand-red">
                  О сервисе
                </a>
                <a href="#" className="text-gray-900 hover:text-brand-red">
                  Партнеры
                </a>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Social Icons */}
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-brand-red">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-brand-red">
                  <Instagram className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-brand-red">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center">
                <div className="w-5 h-5 bg-brand-red rounded-full flex items-center justify-center mr-2">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                <div className="text-brand-red font-bold text-sm">
                  +996 990 555 620
                </div>
                <ChevronDown className="w-4 h-4 text-brand-red ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
