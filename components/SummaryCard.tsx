'use client';

export type DeliveryMethod = 'pickup' | 'delivery';

interface SummaryCardProps {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  netTotal: number;
  deposit: number;
  remaining: number;
  deliveryMethod: DeliveryMethod;
}

export default function SummaryCard({
  subtotal,
  discount,
  deliveryFee,
  netTotal,
  deposit,
  remaining,
  deliveryMethod,
}: SummaryCardProps) {
  return (
    <div className="space-y-3">
      <div className="bg-white/95 border border-red-200 rounded-2xl p-4 shadow-md space-y-2.5 text-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-400 to-emerald-600" />

        <h2 className="font-bold text-emerald-950 text-base border-b border-red-100 pb-2 pt-1 flex items-center gap-1.5">
          <span>🎄</span>
          <span>สรุปยอดและเงื่อนไขส่วนลด</span>
        </h2>

        <div className="flex justify-between text-stone-700">
          <span>ยอดรวมสินค้า</span>
          <span className="font-medium">฿{subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-emerald-700">
          <span>ส่วนลดคริสต์มาส (ครบ 500.- ลด 10%)</span>
          <span className="font-bold">
            {discount > 0 ? `-฿${discount.toLocaleString()}` : '฿0'}
          </span>
        </div>

        <div className="flex justify-between text-stone-700">
          <span>
            ค่าจัดส่ง ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'})
          </span>
          <span className="font-medium">
            {deliveryFee === 0 ? 'ฟรี' : `฿${deliveryFee.toLocaleString()}`}
          </span>
        </div>

        <div className="border-t border-dashed border-red-200 pt-2.5 flex justify-between font-extrabold text-base text-red-800">
          <span>ยอดสุทธิทั้งหมด</span>
          <span>฿{netTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white border border-amber-400/50 rounded-2xl p-4 space-y-2 text-sm shadow-md">
        <h3 className="font-bold text-amber-300 flex items-center gap-1.5">
          <span>✨</span>
          <span>รายละเอียดการชำระเงิน</span>
        </h3>
        <div className="flex justify-between font-bold text-base">
          <span>ยอดมัดจำ (50%)</span>
          <span className="text-amber-300">฿{deposit.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-emerald-100 text-xs">
          <span>ยอดคงเหลือ (ชำระวันรับสินค้า)</span>
          <span className="font-semibold text-white">
            ฿{remaining.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
