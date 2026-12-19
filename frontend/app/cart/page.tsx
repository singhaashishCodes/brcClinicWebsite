
"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
} from "@/app/libs/redux/features/cart/cartSlice";
import { toast } from "@/app/components/utils/ToastProvider";
import ProductCheckoutButton from "@/app/components/utils/ProductCheckoutButton";

const PRODUCT_PRICES: Record<string, number> = {
  "detox-kadha": 499,
  "neem-powder": 499,
};

export default function CartPage() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state: { cart: { items: Array<{ id: string | number; name: string; price: number; quantity: number; image: string }> } }) => state.cart.items
  );

  const getProductPrice = (item: {
    id: string | number;
    price: number;
  }) =>
    PRODUCT_PRICES[String(item.id)] ?? item.price;

  const subtotal = items.reduce(
    (total, item) => total + getProductPrice(item) * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  if (items.length === 0) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">🛒</div>

        <h1 className="text-2xl font-semibold mb-2">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mb-6">
          Looks like you haven't added anything yet.
        </p>

        <Link
          href="/products"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Items */}
        <section className="lg:col-span-2 space-y-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 border rounded-xl p-4"
            >
              {/* Product Image */}
              <div className="relative w-24 h-24 shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <h2 className="font-semibold text-lg">
                  {item.name}
                </h2>

                <p className="text-gray-600 mt-1">
                  {formatPrice(getProductPrice(item))}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => {
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1,
                        })
                      );
                      toast.info(`Quantity updated for ${item.name}`);
                    }}
                    disabled={item.quantity <= 1}
                    className="border rounded-md w-8 h-8 disabled:opacity-40"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => {
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        })
                      );
                      toast.info(`Quantity updated for ${item.name}`);
                    }}
                    className="border rounded-md w-8 h-8"
                  >
                    +
                  </button>

                  <button
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      toast.warning(`${item.name} removed from cart`);
                    }}
                    className="text-red-500 text-sm ml-3"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div className="font-semibold whitespace-nowrap">
                {formatPrice(getProductPrice(item) * item.quantity)}
              </div>
            </div>
          ))}
        </section>

        {/* Order Summary */}
        <aside className="border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">
              Subtotal
            </span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">
              Shipping
            </span>
            <span>Calculated at checkout</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <ProductCheckoutButton
            items={items.map((item) => ({
              productId: String(item.id),
              quantity: item.quantity,
            }))}
          />

          <Link
            href="/products"
            className="block text-center text-sm text-gray-500 mt-4"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}
