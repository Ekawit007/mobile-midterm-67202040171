'use client';

export interface Product {
  id: string;
  name: string;
  unit: string;
  price: number;
  icon: string;
}

interface ProductCardProps {
  product: Product;
  quantity: number | '';
  onChangeQty: (productId: string, rawValue: string | number) => void;
}

export default function ProductCard({
  product,
  quantity,
  onChangeQty,
}: ProductCardProps) {
  const numericQty = quantity === '' ? 0 : quantity;
  const isNegative = numericQty < 0;
  const isSelected = numericQty > 0;

  return (
    <div
      className={`rounded-2xl p-3.5 border transition-all duration-200 flex items-center justify-between gap-3 backdrop-blur-sm ${
        isNegative
          ? 'border-red-500 bg-red-50/95 shadow-sm'
          : isSelected
          ? 'border-emerald-500 bg-white shadow-md ring-1 ring-emerald-200'
          : 'border-red-100 bg-white/95 shadow-sm'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 transition-transform duration-200 ${
            isSelected
              ? 'bg-gradient-to-br from-red-100 to-amber-100 scale-105 shadow-inner'
              : 'bg-gradient-to-br from-red-50 to-emerald-50'
          }`}
        >
          {product.icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-emerald-950 text-sm truncate">
              {product.name}
            </h3>
            {isSelected && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold shrink-0">
                ✓
              </span>
            )}
          </div>
          <p className="text-xs text-stone-500 truncate">{product.unit}</p>
          <p className="font-extrabold text-red-700 text-sm mt-0.5">
            ฿{product.price.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChangeQty(product.id, numericQty - 1)}
          className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 text-red-800 font-bold text-lg active:scale-90 transition flex items-center justify-center"
          aria-label={`ลดจำนวน ${product.name}`}
        >
          −
        </button>

        <input
          type="number"
          inputMode="numeric"
          value={quantity}
          onChange={(e) => onChangeQty(product.id, e.target.value)}
          aria-label={`จำนวน ${product.name}`}
          className={`w-12 h-9 text-center rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 bg-white transition ${
            isNegative
              ? 'border-red-500 text-red-700 focus:ring-red-400'
              : 'border-emerald-200 text-emerald-950 focus:ring-red-500'
          }`}
        />

        <button
          type="button"
          onClick={() => onChangeQty(product.id, numericQty + 1)}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white font-bold text-lg shadow-sm active:scale-90 transition flex items-center justify-center"
          aria-label={`เพิ่มจำนวน ${product.name}`}
        >
          +
        </button>
      </div>
    </div>
  );
}
