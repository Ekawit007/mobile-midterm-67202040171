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
      <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm space-y-2.5 text-sm">
        <h2 className="font-bold text-amber-950 text-base border-b border-amber-100 pb-2">
          สรุปยอดและเงื่อนไขส่วนลด
        </h2>

        <div className="flex justify-between text-stone-700">
          <span>ยอดรวมสินค้า</span>
          <span>฿{subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-emerald-700">
          <span>ส่วนลด (ครบ 500.- ลด 10%)</span>
          <span className="font-semibold">
            {discount > 0 ? `-฿${discount.toLocaleString()}` : '฿0'}
          </span>
        </div>

        <div className="flex justify-between text-stone-700">
          <span>
            ค่าจัดส่ง ({deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'})
          </span>
          <span>{deliveryFee === 0 ? 'ฟรี' : `฿${deliveryFee.toLocaleString()}`}</span>
        </div>

        <div className="border-t border-dashed border-amber-300 pt-2.5 flex justify-between font-bold text-base text-amber-950">
          <span>ยอดสุทธิ</span>
          <span>฿{netTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-2 text-sm">
        <h3 className="font-bold text-amber-950">รายละเอียดการชำระเงิน</h3>
        <div className="flex justify-between font-bold text-amber-800">
          <span>ยอดมัดจำ (50%)</span>
          <span>฿{deposit.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-stone-600 text-xs">
          <span>ยอดคงเหลือ (ชำระวันรับสินค้า)</span>
          <span className="font-medium text-stone-800">
            ฿{remaining.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}