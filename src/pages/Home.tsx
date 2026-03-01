import {
  ChevronLeft,
  ChevronRight,
  Search,
  Instagram,
  MapPin,
  Phone,
  ChevronDown,
  MessageCircle,
  X,
  ArrowUp,
  Play,
  Star,
  Zap,
  Shield,
  Award,
  Clock,
  Truck,
  Settings,
  Eye,
  Download,
  Filter,
  Grid,
  List,
  Heart,
  Share2,
  BookOpen,
  TrendingUp,
  Users,
  CheckCircle,
  Globe,
  Wrench,
  Package,
} from "lucide-react";
import { useState, useEffect } from "react";

// Header Component
const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Header */}
        <div className="py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-16 h-10 mr-3 flex items-center justify-center">
                  <img
                    src="https://i.postimg.cc/qv2XgLtg/image.png"
                    alt="Sino Machinery Logo"
                    className="h-full w-auto object-contain"
                  />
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
                <a href="#" className="text-gray-900 hover:text-red-800">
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
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Social Icons - Hidden on very small screens */}
              <div className="hidden sm:flex items-center space-x-1">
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
              <div className="flex items-center whitespace-nowrap">
                <div className="w-5 h-5 bg-red-800 rounded-full flex items-center justify-center mr-2 shrink-0">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                <div className="text-red-800 font-bold text-xs md:text-sm">
                  +996 990 555 620
                </div>
                <ChevronDown className="w-4 h-4 text-red-800 ml-1 hidden md:block" />
              </div>

              {/* Mobile Menu Button - Placeholder for future logic */}
              <button className="p-2 text-gray-600 lg:hidden">
                <Grid className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Dynamic Hero Showcase Component
const DynamicHeroShowcase = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const brands = [
    {
      name: "HOWO",
      tagline: "Грузовые решения премиум класса",
      color: "from-blue-500 to-indigo-600",
      logo: "https://cdn.builder.io/api/v1/image/assets/TEMP/a28d4149f4d7fb423d492e73833e32036e87981d",
      machines: [
        {
          name: "HOWO A7 Tractor",
          specs: "420 л.с. • Euro 5",
          image:
            "https://cdn.builder.io/api/v1/image/assets/TEMP/717e45ead7b3652c88029ca742991b7b691e4739",
          price: "От $52,000",
          features: ["Экологичный", "Экономичный", "Мощный"],
        },
      ],
    },
    {
      name: "SHACMAN",
      tagline: "Прочность и выносливость",
      color: "from-green-500 to-emerald-600",
      logo: "https://cdn.builder.io/api/v1/image/assets/TEMP/002c0c99da5aaa99bee8d860938df5eb69407bef",
      machines: [
        {
          name: "X3000 Heavy Duty",
          specs: "480 л.с. • 6x4",
          image:
            "https://cdn.builder.io/api/v1/image/assets/TEMP/567ae2e714ceb90f8238cd8b5f9ffbeb8d363fdc",
          price: "От $58,000",
          features: ["Тяжелые условия", "Долговечность", "Мощность"],
        },
      ],
    },
    {
      name: "LiuGong",
      tagline: "Инновации в каждой детали",
      color: "from-yellow-500 to-orange-600",
      logo: "https://static.cdnlogo.com/logos/l/20/liugong.svg",
      machines: [
        {
          name: "LiuGong 856H",
          specs: "220 л.с. • 5 тонн",
          image:
            "https://www.liugong.com/wp-content/uploads/2021/03/856H-Wheel-Loader.png",
          price: "От $62,000",
          features: ["Производительность", "Комфорт", "Надежность"],
        },
      ],
    },
    {
      name: "Shanmon",
      tagline: "Универсальность и мощь",
      color: "from-red-500 to-orange-700",
      logo: "https://www.shanmon-machinery.com/images/shanmon-logo.png",
      machines: [
        {
          name: "Shanmon 388 Backhoe",
          specs: "100 л.с. • 4x4",
          image:
            "https://www.shanmon-machinery.com/uploadfile/202111/1637740443423758.png",
          price: "От $38,000",
          features: ["Многофункциональность", "Компактность", "Эффективность"],
        },
      ],
    },
    {
      name: "Shantui",
      tagline: "Король дорог и карьеров",
      color: "from-gray-600 to-gray-800",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/fc/SHANTUI_Logo.svg",
      machines: [
        {
          name: "Shantui SD16",
          specs: "160 л.с. • 17 тонн",
          image: "https://shantui.com/uploads/allimg/210515/1-2105151F5560-L.png",
          price: "От $85,000",
          features: ["Долговечность", "Мощная тяга", "Простота обслуживания"],
        },
      ],
    },
    {
      name: "Lovol",
      tagline: "Высокая эффективность агротехники",
      color: "from-blue-600 to-blue-800",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Weichai_Lovol_logo.png",
      machines: [
        {
          name: "Lovol FR220D",
          specs: "155 л.с. • 22 тонны",
          image:
            "https://lovol-heavy.com/uploads/allimg/20210515/1-2105151555550-L.png",
          price: "От $92,000",
          features: ["Интеллектуальное управление", "Низкий расход", "Мощь"],
        },
      ],
    },
  ];

  const handleTabChange = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveTab(index);
    setCurrentSlide(0);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextSlide = () => {
    if (isAnimating) return;
    const maxSlides = brands[activeTab].machines.length;
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    const maxSlides = brands[activeTab].machines.length;
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const currentBrand = brands[activeTab];
  const currentMachine = currentBrand.machines[currentSlide];

  return (
    <section className="relative overflow-hidden bg-gray-900">
      {/* Animated Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${currentBrand.color} opacity-10 transition-all duration-1000`}
      ></div>

      {/* Refined Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-red-600/5 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-red-600/5 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        {/* Brand Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-black/30 backdrop-blur-sm rounded-full p-2 border border-white/20">
            {brands.map((brand, index) => (
              <button
                key={index}
                onClick={() => handleTabChange(index)}
                className={`px-8 py-4 rounded-full transition-all duration-300 mx-1 ${activeTab === index
                  ? "bg-red-600 text-white shadow-lg transform scale-105"
                  : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <img src={brand.logo} alt={brand.name} className="h-6" />
                  <span className="font-bold">{brand.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div
            className={`text-white transition-all duration-500 ${isAnimating ? "opacity-0 transform translate-x-4" : "opacity-100 transform translate-x-0"}`}
          >
            <div className="mb-6">
              <div className="inline-block">
                <div
                  className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${currentBrand.color} mb-4`}
                >
                  {currentBrand.name} Premium
                </div>
              </div>
              <h1 className="text-5xl font-bold mb-4 leading-tight">
                {currentMachine.name}
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                {currentBrand.tagline}
              </p>
              <div className="text-2xl font-bold text-red-400 mb-6">
                {currentMachine.price}
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center space-x-2 mb-2">
                  <Settings className="w-5 h-5 text-red-400" />
                  <span className="text-sm font-semibold">
                    Технические характеристики
                  </span>
                </div>
                <div className="text-lg font-bold">{currentMachine.specs}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm font-semibold">
                    Рейтинг качества
                  </span>
                </div>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                  <span className="ml-2 text-sm">5.0</span>
                </div>
              </div>
            </div>

            {/* Features Tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              {currentMachine.features.map((feature, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm border border-white/30 hover:bg-white/30 transition-colors cursor-pointer"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Получить консультацию
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-bold transition-all duration-300">
                Технические характеристики
              </button>
            </div>
          </div>

          {/* Right Side - Machine Showcase */}
          <div className="relative">
            {/* Navigation Arrows */}
            {currentBrand.machines.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Machine Display */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20 overflow-hidden">
              {/* Refined Machine Frame */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <div className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-red-600/10 text-red-600 border border-red-600/20">
                  Live View
                </div>
              </div>

              <div className="relative h-80">
                <img
                  src={currentMachine.image}
                  alt={currentMachine.name}
                  className={`w-full h-full object-contain transition-all duration-500 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
                />

                {/* Floating Info Cards */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-sm font-semibold">В наличии</span>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">Доставка 3-7 дней</span>
                  </div>
                </div>
              </div>

              {/* Machine Slider Indicators */}
              {currentBrand.machines.length > 1 && (
                <div className="flex justify-center space-x-2 mt-4">
                  {currentBrand.machines.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? "bg-white" : "bg-white/40"
                        }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/20">
          {[
            { icon: Users, label: "Довольных клиентов", value: "2,500+" },
            { icon: Truck, label: "Единиц техники", value: "15,000+" },
            { icon: Globe, label: "Стран поставки", value: "25+" },
            { icon: Award, label: "Лет опыта", value: "15+" },
          ].map((stat, index) => (
            <div key={index} className="text-center text-white">
              <stat.icon className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Smart Catalog Explorer Component
const SmartCatalogExplorer = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "Все категории", icon: Grid, count: 156 },
    { id: "loaders", name: "Погрузчики", icon: Package, count: 45 },
    { id: "excavators", name: "Экскаваторы", icon: Settings, count: 32 },
    { id: "graders", name: "Автогрейдеры", icon: Wrench, count: 18 },
    { id: "bulldozers", name: "Бульдозеры", icon: Shield, count: 24 },
    { id: "trucks", name: "Самосвалы", icon: Truck, count: 37 },
  ];

  const products = [
    {
      id: 1,
      name: "LiuGong 856H Wheel Loader",
      category: "loaders",
      price: "от $62,000",
      originalPrice: "$70,000",
      brand: "LiuGong",
      image:
        "https://www.liugong.com/wp-content/uploads/2021/03/856H-Wheel-Loader.png",
      logo: "https://static.cdnlogo.com/logos/l/20/liugong.svg",
      rating: 4.8,
      reviews: 124,
      badges: ["available", "premium"],
      specs: {
        power: "220 л.с.",
        capacity: "5.0 тонн",
        year: "2024",
      },
      features: [
        "Высокая производительность",
        "Комфортная кабина",
        "Надежная гидравлика",
      ],
      discount: 11,
    },
    {
      id: 2,
      name: "Shantui SD16 Bulldozer",
      category: "bulldozers",
      price: "от $85,000",
      brand: "Shantui",
      image: "https://shantui.com/uploads/allimg/210515/1-2105151F5560-L.png",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/fc/SHANTUI_Logo.svg",
      rating: 4.9,
      reviews: 89,
      badges: ["available"],
      specs: {
        power: "160 л.с.",
        weight: "17 тонн",
        year: "2024",
      },
      features: [
        "Мощная тяга",
        "Простая конструкция",
        "Легкое обслуживание",
      ],
    },
    {
      id: 3,
      name: "Lovol FR220D Excavator",
      category: "excavators",
      price: "от $95,000",
      brand: "Lovol",
      image:
        "https://lovol-heavy.com/uploads/allimg/20210515/1-2105151555550-L.png",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Weichai_Lovol_logo.png",
      rating: 4.7,
      reviews: 67,
      badges: ["bestseller"],
      specs: {
        power: "155 л.с.",
        capacity: "1.0 куб.м.",
        year: "2024",
      },
      features: ["Точное управление", "Экономичный двигатель", "Усиленная стрела"],
    },
    {
      id: 4,
      name: "HOWO A7 Dump Truck",
      category: "trucks",
      price: "от $65,000",
      brand: "HOWO",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/717e45ead7b3652c88029ca742991b7b691e4739",
      logo: "https://cdn.builder.io/api/v1/image/assets/TEMP/a28d4149f4d7fb423d492e73833e32036e87981d",
      rating: 4.6,
      reviews: 156,
      badges: ["available", "eco"],
      specs: {
        power: "380 л.с.",
        capacity: "25 тонн",
        year: "2024",
      },
      features: ["Euro 5 стандарт", "Пневмоподвеска", "Кондиционер"],
    },
    {
      id: 5,
      name: "SHACMAN X3000 Heavy Truck",
      category: "trucks",
      price: "от $72,000",
      brand: "SHACMAN",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/567ae2e714ceb90f8238cd8b5f9ffbeb8d363fdc",
      logo: "https://cdn.builder.io/api/v1/image/assets/TEMP/002c0c99da5aaa99bee8d860938df5eb69407bef",
      rating: 4.5,
      reviews: 203,
      badges: ["available"],
      specs: {
        power: "480 л.с.",
        capacity: "30 тонн",
        year: "2024",
      },
      features: ["Тяжелые условия", "Усиленная рама", "Большой топливный бак"],
    },
    {
      id: 6,
      name: "Shanmon 388 Backhoe Loader",
      category: "loaders",
      price: "от $38,000",
      brand: "Shanmon",
      image:
        "https://www.shanmon-machinery.com/uploadfile/202111/1637740443423758.png",
      logo: "https://www.shanmon-machinery.com/images/shanmon-logo.png",
      rating: 4.8,
      reviews: 34,
      badges: ["eco"],
      specs: {
        power: "100 л.с.",
        weight: "8 тонн",
        year: "2024",
      },
      features: [
        "Многофункциональность",
        "Высокая маневренность",
        "Низкие расходы",
      ],
    },
  ];

  const toggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return (
          parseFloat(a.price.replace(/[^0-9]/g, "")) -
          parseFloat(b.price.replace(/[^0-9]/g, ""))
        );
      case "price-high":
        return (
          parseFloat(b.price.replace(/[^0-9]/g, "")) -
          parseFloat(a.price.replace(/[^0-9]/g, ""))
        );
      case "rating":
        return b.rating - a.rating;
      case "popular":
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  const badgeConfig = {
    bestseller: { icon: Star, color: "bg-yellow-500", text: "Хит продаж" },
    available: { icon: CheckCircle, color: "bg-green-500", text: "В наличии" },
    eco: { icon: Zap, color: "bg-blue-500", text: "Эко" },
    premium: { icon: Award, color: "bg-purple-500", text: "Премиум" },
  };

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              Умный каталог техники
            </h2>
            <p className="text-gray-600">
              Найдите идеальную машину для ваших задач
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по каталогу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 border border-gray-300 rounded-full w-80 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </div>

        {/* Advanced Filters & Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${selectedCategory === category.id
                    ? "bg-red-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                  <category.icon className="w-4 h-4" />
                  <span className="font-medium">{category.name}</span>
                  <span className="text-xs opacity-75">({category.count})</span>
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="popular">Популярные</option>
                <option value="price-low">Цена: по возрастанию</option>
                <option value="price-high">Цена: по убыванию</option>
                <option value="rating">По рейтингу</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white shadow-sm" : "text-gray-600"
                    }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow-sm" : "text-gray-600"
                    }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Filters Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="w-4 h-4" />
                <span>Фильтры</span>
              </button>
            </div>
          </div>

          {/* Advanced Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Цена, $
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="От"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="До"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Мощность, л.с.
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Любая</option>
                    <option>До 200</option>
                    <option>200-400</option>
                    <option>400+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Год выпуска
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Любой</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Наличие
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">В наличии</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">Под заказ</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-600">
            Найдено{" "}
            <span className="font-bold text-gray-900">
              {sortedProducts.length}
            </span>{" "}
            единиц техники
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <TrendingUp className="w-4 h-4" />
            <span>Обновлено 2 часа назад</span>
          </div>
        </div>

        {/* Products Grid/List */}
        <div
          className={`grid gap-6 ${viewMode === "grid"
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1"
            }`}
        >
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 group hover:border-red-300 ${viewMode === "list"
                ? "flex items-center space-x-6 p-6"
                : "overflow-hidden"
                }`}
            >
              {/* Image Section */}
              <div
                className={`relative ${viewMode === "list" ? "w-64 h-40 flex-shrink-0" : "h-56"}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 space-y-2">
                  {product.badges.map((badge) => {
                    const config = badgeConfig[badge];
                    return (
                      <div
                        key={badge}
                        className={`${config.color} text-white px-2 py-1 rounded-full flex items-center space-x-1 text-xs font-medium`}
                      >
                        <config.icon className="w-3 h-3" />
                        <span>{config.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Discount Badge */}
                {product.discount && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    -{product.discount}%
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${favorites.has(product.id)
                    ? "bg-red-500 text-white"
                    : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
                    }`}
                >
                  <Heart
                    className={`w-4 h-4 ${favorites.has(product.id) ? "fill-current" : ""}`}
                  />
                </button>

                {/* Quick View Button */}
                <button className="absolute bottom-3 left-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Content Section */}
              <div className={`${viewMode === "list" ? "flex-1" : "p-6"}`}>
                {/* Brand Logo */}
                <div className="flex items-center justify-between mb-3">
                  <img src={product.logo} alt={product.brand} className="h-6" />
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">
                      {product.rating}
                    </span>
                    <span className="text-xs text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                  {product.name}
                </h3>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="text-center p-2 bg-gray-50 rounded-lg"
                    >
                      <div className="text-xs text-gray-500 capitalize">
                        {key === "power"
                          ? "Мощность"
                          : key === "capacity"
                            ? "Грузоподъемность"
                            : key}
                      </div>
                      <div className="text-sm font-bold text-gray-900">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-1 mb-4">
                  {product.features.slice(0, 2).map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Price Section */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {product.price}
                    </div>
                    {product.originalPrice && (
                      <div className="text-sm text-gray-500 line-through">
                        {product.originalPrice}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Лизинг от</div>
                    <div className="text-lg font-bold text-gray-900">
                      $850/мес
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div
                  className={`flex space-x-3 ${viewMode === "list" ? "" : "w-full"}`}
                >
                  <button className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
                    Подробнее
                  </button>
                  <button className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-medium hover:bg-gray-300 transition-colors flex items-center space-x-2">
            <span>Загрузить еще</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/dd0f99f28299112c1e22fc36152069d54d31cf70",
      title: "Гарантия лучшей цены",
      description: "Найдете дешевле — сделаем скидку",
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/46c80db79fadb42c4e5aa1820b5e8af53e0aa8c3",
      title: "Сервис",
      description: "Оказываем сервисное и гарантийное обслуживание",
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/4a5e46d0c152dccca5ff2e303f22fd87bcd1cc09",
      title: "Надежность",
      description: "Более 10 лет на рынке продажи спецтехники в Казахстане",
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/f318dcb72a3c0b6c9a79848ca5369d821e5e106a",
      title: "Лизинг",
      description:
        "Лучшие условия по лизингу. Различные варианты графиков лизинговых платежей",
    },
  ];

  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="mb-6">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="h-10 mx-auto"
                />
              </div>
              <div className="border-t border-gray-600 pt-6">
                <h3 className="text-white font-bold text-sm mb-2">
                  {feature.title}
                </h3>
                <p className="text-white text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const benefits = [
    "Топ 10 диллеров XCMG в мире;",
    "Две собственные базы с большим ассортиментом товаров;",
    "Оригинальные запчасти, масла и расходные материалы;",
    "Полное сервисное обслуживание спецтехники и грузовых автомобилей;",
    "Отправка в любой регион.",
  ];

  return (
    <section className="bg-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div>
            <img
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/2ba14fe9b68825261d69a06ca11c5f5bd603e466"
              alt="О компании"
              className="w-full h-auto rounded-lg"
            />
          </div>

          {/* Content */}
          <div>
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <div className="w-20 h-1 bg-red-800 mr-4"></div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Sino Machinery - это
                </h2>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <ChevronRight className="w-4 h-4 text-red-800 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-lg font-bold text-gray-900">{benefit}</p>
                </div>
              ))}
            </div>

            <button className="bg-red-900 text-white px-6 py-3 rounded-full border-2 border-white text-sm hover:bg-red-800 transition-colors">
              Подробнее о компании
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Video Gallery Section
const VideoGallery = () => {
  return (
    <section className="bg-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-10">
          Отгрузка техники
        </h2>

        <div className="grid grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-white rounded-2xl overflow-hidden flex flex-col items-center justify-center relative group cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-100 aspect-video"
            >
              <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-gray-900/10 transition-colors"></div>
              <div className="relative z-10 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white transform group-hover:scale-110 transition-transform shadow-lg">
                <Play className="w-6 h-6 fill-current ml-1" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-red-600"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// News Section
const NewsSection = () => {
  const articles = [
    {
      title: "Новые самосвалы 2023 года",
      date: "28 июля 2023",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/635a6c95f0df34981acd42d65ac4c2b8bcccc746",
    },
    {
      title: "Самосвал HOWO Sinotruk.",
      date: "23 июля 2023",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/f519e83dc1182d36b70db6a7863a5ed8f9928b4d",
    },
    {
      title: "Популярные китайские спецтехники.",
      date: "21 июля 2023",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/b5f2674ca1112c5672787fe12e326a9d8530e5c8",
    },
    {
      title: "Продажа спецтехники в Казахстане.",
      date: "19 июля 2023",
      image:
        "https://cdn.builder.io/api/1/image/assets/TEMP/19794c256165598af81ba15ab429968ca53601a1",
    },
    {
      title: "Рынок спецтехники в 2023 году.",
      date: "16 июля 2023",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/1805c9f9e6582f3934e7bd735a5d9892f5bb96ab",
    },
    {
      title: "Утиль сбор на спецтехнику в Казахстане",
      date: "13 июля 2023",
      image:
        "https://cdn.builder.io/api/v1/image/assets/TEMP/cbb3540223370f6e99d176ca38b5f3e9e768ab00",
    },
  ];

  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-2xl font-bold text-white">Новости и статьи</h2>
          <button className="border-2 border-white text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-gray-900 transition-colors">
            Все новости
          </button>
        </div>

        <div className="grid grid-cols-6 gap-4 overflow-x-auto">
          {articles.map((article, index) => (
            <div key={index} className="border border-gray-600 min-w-[280px]">
              <div className="p-4">
                <div className="h-32 mb-6">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-white font-bold text-sm mb-8 line-clamp-2">
                  {article.title}
                </h3>
              </div>
              <div className="px-6 pb-8">
                <p className="text-gray-400 text-xs">{article.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
                <div className="flex items-center opacity-80">
                  <div className="ml-3">
                    <div className="text-white text-sm">Спецтехника</div>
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
              <div className="w-16 h-10 mr-3 flex items-center justify-center">
                <img
                  src="https://i.postimg.cc/qv2XgLtg/image.png"
                  alt="Sino Machinery Logo"
                  className="h-full w-auto object-contain"
                />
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
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/1b4c56bbcfbad86e791a7e4b91f2960d6479d979"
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

// Main Home Component
const Home = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <DynamicHeroShowcase />
      <FeaturesSection />
      <SmartCatalogExplorer />
      <AboutSection />
      <VideoGallery />
      <NewsSection />
      <Footer />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-32 right-6 w-12 h-12 bg-red-800 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-colors transform -rotate-90 z-40"
      >
        <ArrowUp className="w-6 h-6" />
      </button>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default Home;
