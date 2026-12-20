"use client";

import { ShoppingCart } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/libs/redux/features/cart/cartSlice";
import { toast } from "./ToastProvider";

type CartProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type AddToCartButtonProps = {
  product: CartProduct;
  className: string;
};

export default function AddToCartButton({
  product,
  className,
}: AddToCartButtonProps) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    if (product.price <= 0) return;

    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={product.price <= 0}
      className={className}
    >
      <ShoppingCart className="w-4 h-4" />
      Add to Cart
    </button>
  );
}
