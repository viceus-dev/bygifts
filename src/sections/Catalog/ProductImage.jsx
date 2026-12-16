import Icon from "../../components/Icon";

export default function ProductImage({ product, className = "" }) {
  if (!product.image) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-brand-banner text-brand-primary/70 ${className}`}>
        <Icon name="image" className="h-8 w-8" />
        <span className="text-xs font-medium">Foto em breve</span>
      </div>
    );
  }
  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      decoding="async"
      className={`object-cover ${product.imagePosition ?? ""} ${className}`}
    />
  );
}
