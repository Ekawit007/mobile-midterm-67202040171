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

  return (
    <div
      className={`bg-white rounded-2xl p-3.5 border shadow-sm flex items-center justify-between gap-3 ${
        isNegative ? 'border-red-400 bg-red-50/40' : 'border-amber-200'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center text-3xl shrink-0">
          {product.icon}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-amber-950 text-sm truncate">
            {product.name}
          </h3>
          <p className="text-xs text-stone-500 truncate">{product.unit}</p>
          <p className="font-bold text-amber-700 text-sm mt-0.5">
            ฿{product.price.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChangeQty(product.id, numericQty - 1)}
          className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 font-bold text-lg active:scale-95 transition flex items-center justify-center"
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
          className={`w-12 h-9 text-center rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 bg-white ${
            isNegative
              ? 'border-red-500 text-red-700 focus:ring-red-400'
              : 'border-amber-300 text-amber-950 focus:ring-amber-500'
          }`}
        />

        <button
          type="button"
          onClick={() => onChangeQty(product.id, numericQty + 1)}
          className="w-9 h-9 rounded-xl bg-amber-700 text-white font-bold text-lg active:scale-95 transition flex items-center justify-center"
          aria-label={`เพิ่มจำนวน ${product.name}`}
        >
          +
        </button>
      </div>
    </div>
  );
}