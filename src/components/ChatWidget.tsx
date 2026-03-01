import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Bubble */}
      {isOpen && (
        <div className="mb-4 relative">
          <div className="bg-white border-2 border-brand-red-light rounded-2xl p-4 w-80 shadow-lg">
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
          <div className="absolute -bottom-1 right-6 w-3 h-3 bg-white border-r-2 border-b-2 border-brand-red-light transform rotate-45"></div>
        </div>
      )}

      {/* Chat Button */}
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-brand-red-light rounded-full animate-ping opacity-20"></div>

        {/* Main Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 bg-brand-red-light rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-colors shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;
