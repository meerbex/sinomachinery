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
        <div key={index} className="product-spec-row py-1">
          <div className="product-spec-label">{spec.label}</div>
          <div className="product-spec-value">{spec.value}</div>
        </div>
      ))}
    </div>
  );
};

export default ProductSpecs;
