import { useState } from "react";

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
              selectedImage === index ? "border-brand-red" : "border-gray-200"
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

export default ProductGallery;
