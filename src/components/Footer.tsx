import { ChevronRight, Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="border-t-4 border-brand-red">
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
                    <div className="text-brand-orange text-sm">Спецтехника</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Запчасти</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Лизинг</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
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
                <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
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
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Партнеры</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Блог</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
                </div>
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Контакты</div>
                  </div>
                  <ChevronRight className="w-2 h-2 text-brand-orange ml-1" />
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
              <div className="w-16 h-10 bg-brand-red rounded flex items-center justify-center mr-3">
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

export default Footer;
