'use client';

import { useState } from 'react';
import ProductCard, { Product } from '../components/ProductCard';
import SummaryCard, { DeliveryMethod } from '../components/SummaryCard';

const PRODUCTS: Product[] = [
  { id: 'butter-cake', name: 'เค้กเนยสด', unit: '1 ปอนด์ (กล่องคริสต์มาส)', price: 180, icon: '🍰' },
  { id: 'butter-cookie', name: 'คุกกี้เนย', unit: 'กระปุก 250 กรัม', price: 120, icon: '🍪' },
  { id: 'brownie', name: 'บราวนี่ปีใหม่', unit: 'กล่อง 6 ชิ้น', price: 150, icon: '🍫' },
];

// ค่าตำแหน่งเกล็ดหิมะแบบคงที่ (ป้องกัน Hydration Error บน Next.js)
const SNOWFLAKES = [
  { id: 1, left: '6%', size: 'text-sm', duration: '7s', delay: '0s' },
  { id: 2, left: '18%', size: 'text-xs', duration: '9s', delay: '1.5s' },
  { id: 3, left: '30%', size: 'text-base', duration: '8s', delay: '0.8s' },
  { id: 4, left: '44%', size: 'text-xs', duration: '10s', delay: '2.4s' },
  { id: 5, left: '58%', size: 'text-sm', duration: '7.5s', delay: '0.3s' },
  { id: 6, left: '72%', size: 'text-base', duration: '8.5s', delay: '1.9s' },
  { id: 7, left: '84%', size: 'text-xs', duration: '9.5s', delay: '3.1s' },
  { id: 8, left: '92%', size: 'text-sm', duration: '6.8s', delay: '1.1s' },
  { id: 9, left: '24%', size: 'text-xs', duration: '11s', delay: '4.2s' },
  { id: 10, left: '66%', size: 'text-xs', duration: '10.5s', delay: '2.8s' },
];

const LIGHT_BULBS = [
  'bg-amber-300 shadow-[0_0_8px_#fcd34d]',
  'bg-red-400 shadow-[0_0_8px_#f87171]',
  'bg-emerald-400 shadow-[0_0_8px_#34d399]',
  'bg-sky-300 shadow-[0_0_8px_#7dd3fc]',
  'bg-amber-300 shadow-[0_0_8px_#fcd34d]',
  'bg-red-400 shadow-[0_0_8px_#f87171]',
  'bg-emerald-400 shadow-[0_0_8px_#34d399]',
  'bg-sky-300 shadow-[0_0_8px_#7dd3fc]',
  'bg-amber-300 shadow-[0_0_8px_#fcd34d]',
  'bg-red-400 shadow-[0_0_8px_#f87171]',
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

  // เงื่อนไขส่วนลด: ยอดรวมตั้งแต่ 500 บาทขึ้นไป ลด 10%
  const discount = subtotal >= 500 ? Math.round(subtotal * 0.1) : 0;
  const remainingForDiscount = subtotal < 500 ? 500 - subtotal : 0;
  const discountProgress = Math.min(100, Math.round((subtotal / 500) * 100));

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
    setOrderCode(`STVC-XMAS-${randomCode}`);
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
    <div className="min-h-screen w-full flex justify-center bg-gradient-to-b from-emerald-950 via-red-950 to-emerald-950 overflow-x-hidden">
      {/* เฟรม Mobile-First อ้างอิงขนาด 390px */}
      <div className="w-full max-w-[390px] min-h-screen bg-gradient-to-b from-[#fffafa] via-[#fff7f2] to-[#eefaf3] shadow-2xl flex flex-col relative overflow-x-hidden">
        
        {/* เอฟเฟกต์หิมะตกทั่วหน้าจอ (ไม่บังการคลิก) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-10"
        >
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              style={{
                left: flake.left,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
              className={`absolute -top-6 text-sky-200/90 drop-shadow-sm select-none animate-snowfall ${flake.size}`}
            >
              ❄
            </span>
          ))}
        </div>

        {/* Top Header ธีมคริสต์มาส + สายไฟกระพริบ */}
        <header className="sticky top-0 z-30 bg-gradient-to-r from-red-800 via-red-700 to-emerald-900 text-white shadow-md">
          <div className="px-4 h-14 flex items-center justify-between">
            {screen === 0 ? (
              <span className="text-xl drop-shadow" aria-hidden="true">
                🎄
              </span>
            ) : (
              <button
                type="button"
                onClick={handleBack}
                className="w-9 h-9 -ml-2 rounded-xl flex items-center justify-center text-xl active:bg-white/15 transition"
                aria-label="ย้อนกลับ"
              >
                ←
              </button>
            )}

            <div className="text-center truncate px-2">
              <h1 className="font-bold text-base tracking-tight truncate">
                {screen === 0 && 'STVC New Year Treats'}
                {screen === 1 && 'เลือกสินค้าและสั่งจอง'}
                {screen === 2 && 'สรุปยอดและชำระเงิน'}
                {screen === 3 && 'ยืนยันคำสั่งซื้อ'}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setScreen(1)}
              className="relative w-9 h-9 -mr-1 rounded-xl flex items-center justify-center active:bg-white/15 transition"
              aria-label="ตะกร้าสินค้า"
            >
              <span className="text-lg">🛷</span>
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-300 text-red-950 text-[10px] font-extrabold flex items-center justify-center shadow">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* สายไฟประดับคริสต์มาสกระพริบ */}
          <div
            aria-hidden="true"
            className="flex justify-around items-center px-3 py-1.5 bg-emerald-950/50 border-t border-white/10"
          >
            {LIGHT_BULBS.map((colorClass, index) => (
              <span
                key={index}
                style={{ animationDelay: `${index * 0.22}s` }}
                className={`w-2.5 h-2.5 rounded-full animate-twinkle ${colorClass}`}
              />
            ))}
          </div>
        </header>

        {/* Step Indicator (หน้า 1-3) */}
        {screen >= 1 && (
          <nav
            aria-label="ขั้นตอนการสั่งซื้อ"
            className="relative z-20 flex items-center justify-between gap-2 px-4 py-3 bg-white/90 backdrop-blur border-b border-red-100"
          >
            {[
              { id: 1, label: '1. เลือกสินค้า' },
              { id: 2, label: '2. สรุปยอด' },
              { id: 3, label: '3. ยืนยัน' },
            ].map((step) => (
              <div
                key={step.id}
                className={`flex-1 text-center py-1.5 px-2 rounded-full text-xs transition-all duration-300 ${
                  screen === step.id
                    ? 'bg-gradient-to-r from-red-700 to-red-600 text-white font-bold shadow-sm'
                    : 'bg-red-50 text-red-900/60 border border-red-100'
                }`}
              >
                {step.label}
              </div>
            ))}
          </nav>
        )}

        {/* พื้นที่เนื้อหาหลัก (เปลี่ยนหน้าพร้อมแอนิเมชัน) */}
        <main key={screen} className="relative z-20 flex-1 p-4 space-y-4 pb-28 animate-fade-slide">
          
          {/* Validation Alert */}
          {errorMsg && (
            <div
              role="alert"
              className="bg-red-50 border-2 border-red-400 text-red-800 px-3.5 py-2.5 rounded-2xl text-xs font-semibold flex items-start gap-2 shadow-sm animate-fade-slide"
            >
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* ================= หน้า 0: หน้าหลัก ================= */}
          {screen === 0 && (
            <div className="space-y-4">
              {/* Hero Banner คริสต์มาส */}
              <div className="relative rounded-3xl bg-gradient-to-br from-red-700 via-red-800 to-emerald-950 text-white p-5 shadow-lg overflow-hidden border border-amber-300/40">
                <div className="absolute -right-4 -top-4 text-7xl opacity-20 select-none">
                  ❄️
                </div>
                <div className="absolute right-3 bottom-2 text-5xl opacity-90 select-none">
                  🎅
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-amber-300 text-red-950 px-3 py-0.5 rounded-full shadow-sm">
                  ✨ Merry Christmas & New Year
                </span>
                <h2 className="text-xl font-extrabold leading-snug mt-2.5">
                  เบเกอรี่เทศกาลปีใหม่
                  <br />
                  หอมกรุ่นรับลมหนาว
                </h2>
                <p className="text-xs text-red-100 mt-1.5 max-w-[230px]">
                  สั่งจองเค้กเนยสดและคุกกี้โฮมเมดจาก STVC พร้อมกล่องของขวัญสุดพิเศษ
                </p>
              </div>

              {/* แบนเนอร์โปรโมชัน */}
              <div className="bg-gradient-to-r from-amber-50 via-white to-emerald-50 border border-amber-300 rounded-2xl px-3.5 py-3 text-xs text-emerald-950 font-semibold flex items-center gap-2.5 shadow-sm">
                <span className="text-xl shrink-0">🎁</span>
                <span>
                  <strong className="text-red-700">โปรคริสต์มาส:</strong> สั่งครบ 500 บาท รับส่วนลดทันที 10%
                </span>
              </div>

              {/* สินค้าแนะนำ */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                    <span>🌟</span>
                    <span>เมนูยอดนิยมเทศกาล</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setScreen(1)}
                    className="text-xs font-bold text-red-700 active:opacity-70"
                  >
                    ดูทั้งหมด →
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {PRODUCTS.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="bg-white/95 border border-red-100 rounded-2xl p-3 shadow-sm flex flex-col justify-between gap-2 active:scale-[0.98] transition"
                    >
                      <div className="h-24 rounded-xl bg-gradient-to-br from-red-50 via-amber-50 to-emerald-50 flex items-center justify-center text-4xl relative">
                        <span className="absolute top-1.5 right-2 text-xs">✨</span>
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-bold text-emerald-950 text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-stone-500 truncate">{item.unit}</p>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-extrabold text-red-700 text-sm">
                          ฿{item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item.id)}
                          className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-800 text-white font-bold flex items-center justify-center shadow-sm active:scale-90 transition"
                          aria-label={`เพิ่ม ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ปุ่มเริ่มสั่งจองแบบมีแสง Shimmer */}
              <button
                type="button"
                onClick={() => setScreen(1)}
                className="btn-shimmer w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-emerald-800 text-white font-bold text-sm shadow-lg active:scale-[0.98] transition"
              >
                🎄 เริ่มสั่งจองเบเกอรี่ปีใหม่ →
              </button>
            </div>
          )}

          {/* ================= หน้า 1: Order Form ================= */}
          {screen === 1 && (
            <div className="space-y-4">
              {/* การ์ดแถบความคืบหน้าโปรโมชันแบบ Real-time */}
              <div
                className={`rounded-2xl p-3.5 text-xs border shadow-sm transition-all duration-300 space-y-2 ${
                  subtotal >= 500
                    ? 'bg-gradient-to-r from-emerald-50 to-amber-50 border-emerald-400 text-emerald-900 font-bold'
                    : 'bg-white/95 border-amber-300 text-emerald-950'
                }`}
              >
                {subtotal >= 500 ? (
                  <p className="flex items-center gap-1.5">
                    <span>🎉</span>
                    <span>
                      ปลดล็อกส่วนลดคริสต์มาส 10% แล้ว! (ประหยัด ฿
                      {discount.toLocaleString()})
                    </span>
                  </p>
                ) : (
                  <p>
                    🎁 สั่งครบ 500 บาท ลดทันที 10%{' '}
                    {subtotal > 0 && (
                      <span className="font-bold text-red-700">
                        (ขาดอีก ฿{remainingForDiscount.toLocaleString()})
                      </span>
                    )}
                  </p>
                )}

                {/* แถบ Progress Bar เคลื่อนไหว */}
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${discountProgress}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      subtotal >= 500
                        ? 'bg-gradient-to-r from-emerald-500 to-amber-400'
                        : 'bg-gradient-to-r from-red-600 to-amber-400'
                    }`}
                  />
                </div>
              </div>

              {/* รายการสินค้า */}
              <section className="space-y-2.5">
                <h2 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                  <span>🧁</span>
                  <span>รายการสินค้า</span>
                </h2>
                {PRODUCTS.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={quantities[product.id]}
                    onChangeQty={handleChangeQty}
                  />
                ))}
              </section>

              {/* วิธีรับสินค้า */}
              <section className="bg-white/95 border border-red-100 rounded-2xl p-4 space-y-2.5 shadow-sm">
                <h2 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                  <span>🛷</span>
                  <span>วิธีรับสินค้า</span>
                </h2>

                <label className="flex items-center justify-between p-3 rounded-xl border border-stone-200 cursor-pointer transition has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-600">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={deliveryMethod === 'pickup'}
                      onChange={(e) =>
                        setDeliveryMethod(e.target.value as DeliveryMethod)
                      }
                      className="w-4 h-4 accent-emerald-700"
                    />
                    <span className="text-sm text-stone-800 font-medium">
                      รับที่จุดจำหน่าย STVC
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    ฟรี
                  </span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-stone-200 cursor-pointer transition has-[:checked]:bg-red-50 has-[:checked]:border-red-600">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      checked={deliveryMethod === 'delivery'}
                      onChange={(e) =>
                        setDeliveryMethod(e.target.value as DeliveryMethod)
                      }
                      className="w-4 h-4 accent-red-700"
                    />
                    <span className="text-sm text-stone-800 font-medium">จัดส่งถึงที่</span>
                  </div>
                  <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
                    +฿40
                  </span>
                </label>
              </section>
            </div>
          )}

          {/* ================= หน้า 2: Summary & Payment ================= */}
          {screen === 2 && (
            <div className="space-y-4">
              <div className="bg-white/95 border border-red-100 rounded-2xl p-4 shadow-sm space-y-2">
                <h2 className="font-bold text-emerald-950 text-sm border-b border-red-100 pb-2 flex items-center gap-1.5">
                  <span>🎁</span>
                  <span>รายการที่เลือก ({totalItems} ชิ้น)</span>
                </h2>
                {selectedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm text-stone-700"
                  >
                    <span>
                      {item.icon} {item.name} × {quantities[item.id]}
                    </span>
                    <span className="font-semibold text-emerald-950">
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

          {/* ================= หน้า 3: Confirmation ================= */}
          {screen === 3 && (
            <div className="bg-white/95 border-2 border-amber-300 rounded-3xl p-5 shadow-lg text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-2 left-3 text-xl opacity-75">✨</div>
              <div className="absolute top-2 right-3 text-xl opacity-75">🎄</div>

              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center text-3xl font-bold shadow-md animate-pop-in">
                ✓
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-emerald-950">
                  บันทึกคำสั่งจองสำเร็จ!
                </h2>
                <p className="text-xs text-red-700 font-medium mt-0.5">
                  Merry Christmas & Happy New Year 🎅
                </p>
              </div>

              <div className="bg-gradient-to-b from-red-50/70 to-emerald-50/70 border border-red-200 rounded-2xl p-4 text-sm text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-600">รหัสคำสั่งซื้อ</span>
                  <span className="font-extrabold text-red-800">{orderCode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">สถานะเบื้องต้น</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200 text-amber-950">
                    รอชำระเงินมัดจำ
                  </span>
                </div>

                <hr className="border-dashed border-red-200 my-1" />

                <div className="flex justify-between">
                  <span className="text-stone-600">วิธีรับสินค้า</span>
                  <span className="text-stone-800 font-medium">
                    {deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย STVC' : 'จัดส่งถึงที่'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">ยอดสุทธิทั้งหมด</span>
                  <span className="font-semibold">฿{netTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-extrabold text-emerald-800">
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
                  className="btn-shimmer w-full py-3 rounded-2xl bg-gradient-to-r from-red-700 to-emerald-800 text-white font-bold text-sm shadow active:scale-[0.98] transition"
                >
                  🎁 สั่งซื้อรายการใหม่
                </button>
                <button
                  type="button"
                  onClick={() => handleReset(0)}
                  className="w-full py-3 rounded-2xl border border-emerald-700 text-emerald-800 font-bold text-sm active:bg-emerald-50 transition"
                >
                  กลับหน้าหลัก
                </button>
              </div>
            </div>
          )}
        </main>

        {/* ================= Bottom Sticky Navigation / Action Bar ================= */}
        {screen === 0 && (
          <nav className="fixed bottom-0 z-30 w-full max-w-[390px] bg-white/95 backdrop-blur border-t border-red-100 px-6 py-2.5 flex justify-around text-xs shadow-lg">
            <button
              type="button"
              onClick={() => setScreen(0)}
              className="flex flex-col items-center gap-0.5 text-red-700 font-bold"
            >
              <span className="text-lg">🎄</span>
              <span>หน้าหลัก</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen(1)}
              className="flex flex-col items-center gap-0.5 text-stone-500"
            >
              <span className="text-lg">🎁</span>
              <span>สั่งจอง</span>
            </button>
          </nav>
        )}

        {screen === 1 && (
          <footer className="fixed bottom-0 z-30 w-full max-w-[390px] bg-white/95 backdrop-blur border-t border-red-200 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
            <div>
              <p className="text-[11px] text-stone-500">
                ยอดสุทธิ ({totalItems} ชิ้น)
                {discount > 0 ? ' • ลด 10% 🎄' : ''}
              </p>
              <p className="text-lg font-extrabold text-red-800">
                ฿{netTotal.toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={handleGoToSummary}
              className="btn-shimmer px-5 py-3 rounded-2xl bg-gradient-to-r from-red-700 to-emerald-800 text-white font-bold text-sm shadow active:scale-95 transition shrink-0"
            >
              สรุปยอดชำระ →
            </button>
          </footer>
        )}

        {screen === 2 && (
          <footer className="fixed bottom-0 z-30 w-full max-w-[390px] bg-white/95 backdrop-blur border-t border-red-200 px-4 py-3 flex gap-2.5 shadow-lg">
            <button
              type="button"
              onClick={() => setScreen(1)}
              className="flex-1 py-3 rounded-2xl border border-red-700 text-red-800 font-bold text-sm active:bg-red-50 transition"
            >
              แก้ไขรายการ
            </button>
            <button
              type="button"
              onClick={handleConfirmOrder}
              className="btn-shimmer flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-800 text-white font-bold text-sm shadow active:scale-95 transition"
            >
              ยืนยันคำสั่งซื้อ ✨
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
