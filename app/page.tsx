'use client';

import { useState } from 'react';
import ProductCard, { Product } from '../components/ProductCard';
import SummaryCard, { DeliveryMethod } from '../components/SummaryCard';

const PRODUCTS: Product[] = [
  { id: 'butter-cake', name: 'เค้กเนยสด', unit: '1 ปอนด์', price: 180, icon: '🍰' },
  { id: 'butter-cookie', name: 'คุกกี้เนย', unit: 'กระปุก 250 กรัม', price: 120, icon: '🍪' },
  { id: 'brownie', name: 'บราวนี่ปีใหม่', unit: 'กล่อง 6 ชิ้น', price: 150, icon: '🍫' },
];

type ScreenStep = 0 | 1 | 2 | 3;

export default function HomePage() {
  const [screen, setScreen] = useState<ScreenStep>(0);

  const [quantities, setQuantities] = useState<Record<string, number | ''>>({
    'butter-cake': 0,
    'butter-cookie': 0,
    brownie: 0,
  });

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [orderCode, setOrderCode] = useState<string>('');

  const handleChangeQty = (productId: string, rawValue: string | number) => {
    if (rawValue === '') {
      setQuantities((prev) => ({ ...prev, [productId]: '' }));
      setErrorMsg('');
      return;
    }

    const num = Number(rawValue);
    if (Number.isNaN(num)) return;

    setQuantities((prev) => ({ ...prev, [productId]: num }));

    if (num < 0) {
      setErrorMsg('จำนวนสินค้าต้องไม่ติดลบ กรุณากรอกตัวเลขตั้งแต่ 0 ขึ้นไป');
    } else {
      setErrorMsg('');
    }
  };

  const hasNegative = Object.values(quantities).some((q) => Number(q) < 0);

  const totalItems = Object.values(quantities).reduce<number>((sum, q) => {
    const val = Number(q);
    return sum + (val > 0 ? val : 0);
  }, 0);

  const subtotal = PRODUCTS.reduce<number>((sum, item) => {
    const qty = Number(quantities[item.id]);
    return sum + (qty > 0 ? qty * item.price : 0);
  }, 0);

  const discount = subtotal >= 500 ? Math.round(subtotal * 0.1) : 0;
  const remainingForDiscount = subtotal < 500 ? 500 - subtotal : 0;

  const deliveryFee = deliveryMethod === 'delivery' && totalItems > 0 ? 40 : 0;

  const netTotal = subtotal - discount + deliveryFee;
  const deposit = Math.ceil(netTotal * 0.5);
  const remaining = netTotal - deposit;

  const selectedProducts = PRODUCTS.filter((p) => Number(quantities[p.id]) > 0);

  const handleQuickAdd = (productId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(0, Number(prev[productId] || 0)) + 1,
    }));
    setErrorMsg('');
    setScreen(1);
  };

  const handleGoToSummary = () => {
    if (hasNegative) {
      setErrorMsg('ไม่สามารถดำเนินการต่อได้ เนื่องจากมีจำนวนสินค้าติดลบ');
      return;
    }
    if (totalItems === 0) {
      setErrorMsg('กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น (จำนวนต้องมากกว่า 0)');
      return;
    }
    setErrorMsg('');
    setScreen(2);
  };

  const handleConfirmOrder = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderCode(`STVC-NY-${randomCode}`);
    setScreen(3);
  };

  const handleReset = (targetScreen: ScreenStep = 1) => {
    setQuantities({
      'butter-cake': 0,
      'butter-cookie': 0,
      brownie: 0,
    });
    setDeliveryMethod('pickup');
    setErrorMsg('');
    setOrderCode('');
    setScreen(targetScreen);
  };

  const handleBack = () => {
    if (screen === 3) {
      setScreen(0);
    } else if (screen === 2) {
      setScreen(1);
    } else if (screen === 1) {
      setScreen(0);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center bg-stone-200 overflow-x-hidden">
      <div className="w-full max-w-[390px] min-h-screen bg-amber-50/60 shadow-xl flex flex-col relative overflow-x-hidden">
        <header className="sticky top-0 z-20 bg-amber-700 text-white px-4 h-14 flex items-center justify-between shadow-sm">
          {screen === 0 ? (
            <span className="text-lg" aria-hidden="true">
              🎁
            </span>
          ) : (
            <button
              type="button"
              onClick={handleBack}
              className="w-9 h-9 -ml-2 rounded-lg flex items-center justify-center text-xl active:bg-amber-800"
              aria-label="ย้อนกลับ"
            >
              ←
            </button>
          )}

          <h1 className="font-bold text-base tracking-tight truncate px-2">
            {screen === 0 && 'STVC New Year Treats'}
            {screen === 1 && 'เลือกสินค้าและสั่งจอง'}
            {screen === 2 && 'สรุปยอดและชำระเงิน'}
            {screen === 3 && 'ยืนยันคำสั่งซื้อ'}
          </h1>

          <button
            type="button"
            onClick={() => setScreen(1)}
            className="relative w-9 h-9 -mr-1 rounded-lg flex items-center justify-center active:bg-amber-800"
            aria-label="ตะกร้าสินค้า"
          >
            <span>🛒</span>
            {totalItems > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-amber-800 text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </header>

        {screen >= 1 && (
          <nav
            aria-label="ขั้นตอนการสั่งซื้อ"
            className="flex items-center justify-between gap-2 px-4 py-3 bg-white border-b border-amber-100"
          >
            {[
              { id: 1, label: '1. เลือกสินค้า' },
              { id: 2, label: '2. สรุปยอด' },
              { id: 3, label: '3. ยืนยัน' },
            ].map((step) => (
              <div
                key={step.id}
                className={`flex-1 text-center py-1.5 px-2 rounded-full text-xs transition-colors ${
                  screen === step.id
                    ? 'bg-amber-700 text-white font-semibold shadow-sm'
                    : 'bg-amber-50 text-amber-800/70 border border-amber-200'
                }`}
              >
                {step.label}
              </div>
            ))}
          </nav>
        )}

        <main className="flex-1 p-4 space-y-4 pb-28">
          {errorMsg && (
            <div
              role="alert"
              className="bg-red-50 border border-red-300 text-red-700 px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-start gap-2"
            >
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {screen === 0 && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-amber-700 to-amber-500 text-white p-5 shadow-md space-y-2">
                <span className="inline-block text-[11px] font-semibold bg-white/20 px-2.5 py-0.5 rounded-full">
                  New Year Bakery Pre-Order
                </span>
                <h2 className="text-xl font-bold leading-snug">
                  เบเกอรี่เทศกาลปีใหม่
                  <br />
                  อบสดใหม่ทุกออเดอร์
                </h2>
                <p className="text-xs text-amber-100">
                  สั่งจองล่วงหน้า รับที่จุดจำหน่าย STVC หรือเลือกบริการจัดส่ง
                </p>
              </div>

              <div className="bg-amber-100 border border-amber-300 rounded-xl px-3.5 py-3 text-xs text-amber-950 font-medium flex items-center gap-2">
                <span className="text-base">🎉</span>
                <span>โปรโมชันปีใหม่: สั่งครบ 500 บาท รับส่วนลดทันที 10%</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-amber-950 text-sm">สินค้าแนะนำ</h3>
                  <button
                    type="button"
                    onClick={() => setScreen(1)}
                    className="text-xs font-medium text-amber-700"
                  >
                    ดูทั้งหมด →
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {PRODUCTS.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-amber-200 rounded-2xl p-3 shadow-sm flex flex-col justify-between gap-2"
                    >
                      <div className="h-24 rounded-xl bg-amber-100/80 flex items-center justify-center text-4xl">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-bold text-amber-950 text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-stone-500">{item.unit}</p>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-bold text-amber-700 text-sm">
                          ฿{item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item.id)}
                          className="w-8 h-8 rounded-lg bg-amber-700 text-white font-bold flex items-center justify-center active:scale-95"
                          aria-label={`เพิ่ม ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScreen(1)}
                className="w-full py-3.5 rounded-2xl bg-amber-700 text-white font-bold text-sm shadow-md active:bg-amber-800"
              >
                เริ่มสั่งจองสินค้า →
              </button>
            </div>
          )}

          {screen === 1 && (
            <div className="space-y-4">
              <div
                className={`rounded-xl p-3 text-xs border ${
                  subtotal >= 500
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
                    : 'bg-amber-100/80 border-amber-300 text-amber-950'
                }`}
              >
                {subtotal >= 500 ? (
                  <p>
                    🎉 ครบเงื่อนไขแล้ว! คุณได้รับส่วนลด 10% (-฿
                    {discount.toLocaleString()})
                  </p>
                ) : (
                  <p>
                    🎁 สั่งครบ 500 บาท ลดทันที 10%{' '}
                    {subtotal > 0 && (
                      <span className="font-bold text-amber-800">
                        (ขาดอีก ฿{remainingForDiscount.toLocaleString()})
                      </span>
                    )}
                  </p>
                )}
              </div>

              <section className="space-y-2.5">
                <h2 className="font-bold text-amber-950 text-sm">รายการสินค้า</h2>
                {PRODUCTS.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={quantities[product.id]}
                    onChangeQty={handleChangeQty}
                  />
                ))}
              </section>

              <section className="bg-white border border-amber-200 rounded-2xl p-4 space-y-2.5 shadow-sm">
                <h2 className="font-bold text-amber-950 text-sm">วิธีรับสินค้า</h2>

                <label className="flex items-center justify-between p-3 rounded-xl border border-amber-200 cursor-pointer has-[:checked]:bg-amber-50 has-[:checked]:border-amber-600">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={deliveryMethod === 'pickup'}
                      onChange={(e) =>
                        setDeliveryMethod(e.target.value as DeliveryMethod)
                      }
                      className="w-4 h-4 accent-amber-700"
                    />
                    <span className="text-sm text-stone-800">รับที่จุดจำหน่าย</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700">ฟรี</span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-amber-200 cursor-pointer has-[:checked]:bg-amber-50 has-[:checked]:border-amber-600">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      checked={deliveryMethod === 'delivery'}
                      onChange={(e) =>
                        setDeliveryMethod(e.target.value as DeliveryMethod)
                      }
                      className="w-4 h-4 accent-amber-700"
                    />
                    <span className="text-sm text-stone-800">จัดส่ง</span>
                  </div>
                  <span className="text-xs font-bold text-amber-800">+฿40</span>
                </label>
              </section>
            </div>
          )}

          {screen === 2 && (
            <div className="space-y-4">
              <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm space-y-2">
                <h2 className="font-bold text-amber-950 text-sm border-b border-amber-100 pb-2">
                  รายการที่เลือก ({totalItems} ชิ้น)
                </h2>
                {selectedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-stone-700"
                  >
                    <span>
                      {item.name} × {quantities[item.id]}
                    </span>
                    <span className="font-medium">
                      ฿{(item.price * Number(quantities[item.id])).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <SummaryCard
                subtotal={subtotal}
                discount={discount}
                deliveryFee={deliveryFee}
                netTotal={netTotal}
                deposit={deposit}
                remaining={remaining}
                deliveryMethod={deliveryMethod}
              />
            </div>
          )}

          {screen === 3 && (
            <div className="bg-white border border-amber-200 rounded-2xl p-5 shadow-sm text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-bold">
                ✓
              </div>

              <div>
                <h2 className="text-lg font-bold text-amber-950">
                  บันทึกคำสั่งจองสำเร็จ
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  STVC New Year Treats Mobile
                </p>
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-sm text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-600">รหัสคำสั่งซื้อ</span>
                  <span className="font-bold text-amber-950">{orderCode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">สถานะเบื้องต้น</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-200 text-amber-950">
                    รอชำระเงินมัดจำ
                  </span>
                </div>

                <hr className="border-dashed border-amber-300 my-1" />

                <div className="flex justify-between">
                  <span className="text-stone-600">วิธีรับสินค้า</span>
                  <span className="text-stone-800">
                    {deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย' : 'จัดส่ง'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">ยอดสุทธิทั้งหมด</span>
                  <span className="font-medium">฿{netTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-amber-800">
                  <span>ยอดมัดจำ (50%)</span>
                  <span>฿{deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-stone-600">
                  <span>ยอดคงเหลือวันรับสินค้า</span>
                  <span>฿{remaining.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleReset(1)}
                  className="w-full py-3 rounded-xl bg-amber-700 text-white font-bold text-sm active:bg-amber-800"
                >
                  สั่งซื้อรายการใหม่
                </button>
                <button
                  type="button"
                  onClick={() => handleReset(0)}
                  className="w-full py-3 rounded-xl border border-amber-700 text-amber-800 font-semibold text-sm active:bg-amber-50"
                >
                  กลับหน้าหลัก
                </button>
              </div>
            </div>
          )}
        </main>

        {screen === 0 && (
          <nav className="fixed bottom-0 w-full max-w-[390px] bg-white border-t border-amber-200 px-6 py-2.5 flex justify-around text-xs">
            <button
              type="button"
              onClick={() => setScreen(0)}
              className="flex flex-col items-center gap-0.5 text-amber-800 font-bold"
            >
              <span className="text-lg">🏠</span>
              <span>หน้าหลัก</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen(1)}
              className="flex flex-col items-center gap-0.5 text-stone-500"
            >
              <span className="text-lg">🧁</span>
              <span>สั่งจอง</span>
            </button>
          </nav>
        )}

        {screen === 1 && (
          <footer className="fixed bottom-0 w-full max-w-[390px] bg-white border-t border-amber-200 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
            <div>
              <p className="text-[11px] text-stone-500">
                ยอดสุทธิ ({totalItems} ชิ้น){discount > 0 ? ' • ลด 10%' : ''}
              </p>
              <p className="text-lg font-bold text-amber-950">
                ฿{netTotal.toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={handleGoToSummary}
              className="px-5 py-3 rounded-xl bg-amber-700 text-white font-bold text-sm active:bg-amber-800 shrink-0"
            >
              สรุปยอดชำระ →
            </button>
          </footer>
        )}

        {screen === 2 && (
          <footer className="fixed bottom-0 w-full max-w-[390px] bg-white border-t border-amber-200 px-4 py-3 flex gap-2.5 shadow-lg">
            <button
              type="button"
              onClick={() => setScreen(1)}
              className="flex-1 py-3 rounded-xl border border-amber-700 text-amber-800 font-bold text-sm active:bg-amber-50"
            >
              แก้ไขรายการ
            </button>
            <button
              type="button"
              onClick={handleConfirmOrder}
              className="flex-1 py-3 rounded-xl bg-amber-700 text-white font-bold text-sm active:bg-amber-800"
            >
              ยืนยันคำสั่งซื้อ →
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}