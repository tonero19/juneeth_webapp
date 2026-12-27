"use client";

import { COURSE_CATALOG } from "@juneeth/core";
import { colors } from "@juneeth/tokens";
import { useShell } from "./ShellContext";

export function CartDrawer() {
  const {
    items,
    totals,
    promoCode,
    setPromoCode,
    removeFromCart,
    isCartOpen,
    setCartOpen,
  } = useShell();

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50"
    >
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl">
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-4">
            <h2
              className="text-lg font-bold"
              style={{ color: colors.navyPrimary }}
            >
              Your Cart ({totals.itemCount})
            </h2>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100"
            >
              Close
            </button>
          </div>

          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Your cart is empty. Add a SAFe® certification or free workshop to
              get started.
            </p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const course = COURSE_CATALOG.find(
                  (c) => c.id === item.courseId
                );
                if (!course) return null;
                return (
                  <li
                    key={item.courseId}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3"
                  >
                    <div>
                      <p
                        className="text-sm font-bold"
                        style={{ color: colors.navyPrimary }}
                      >
                        {course.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        Qty {item.quantity} ·{" "}
                        {course.priceEur === 0
                          ? "Free"
                          : `€${course.priceEur * item.quantity}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.courseId)}
                      className="text-xs font-semibold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="mb-2 block text-xs font-semibold text-slate-600">
            Promo Code (try EARLYBIRD150)
          </label>
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="EARLYBIRD150"
            className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase outline-none focus:border-[#0f3a77]"
          />

          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>€{totals.subtotalEur}</span>
            </div>
            {totals.promo.applied && (
              <div
                className="flex justify-between font-semibold"
                style={{ color: colors.emeraldCta }}
              >
                <span>Discount ({totals.promo.code})</span>
                <span>-€{totals.promo.discountEur}</span>
              </div>
            )}
            <div
              className="flex justify-between pt-1 text-base font-bold"
              style={{ color: colors.navyPrimary }}
            >
              <span>Total</span>
              <span>€{totals.totalEur}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            className="mt-4 w-full rounded-xl py-3 text-sm font-bold text-white transition disabled:opacity-40"
            style={{ backgroundColor: colors.emeraldCta }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
