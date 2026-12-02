"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { CheckIcon, PlusIcon } from "@/components/icons";

type Mini = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  unit: string;
  minQty: number;
  icon: string;
  image: string;
};

export function AddToCartButton({
  item,
  label,
  addedLabel,
  compact = false,
}: {
  item: Mini;
  label: string;
  addedLabel: string;
  compact?: boolean;
}) {
  const { add } = useCart();
  const [done, setDone] = useState(false);

  function handleClick() {
    add(
      {
        id: item.id,
        slug: item.slug,
        sku: item.sku,
        name: item.name,
        brand: item.brand,
        price: item.price,
        unit: item.unit,
        minQty: item.minQty,
        icon: item.icon,
        image: item.image,
      },
      1,
    );
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  }

  if (compact) {
    return (
      <button
        type="button"
        className="card-add"
        onClick={handleClick}
        aria-label={label}
        title={done ? addedLabel : label}
      >
        {done ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
      </button>
    );
  }

  return (
    <button type="button" className="btn btn-primary" onClick={handleClick}>
      {done ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
      {done ? addedLabel : label}
    </button>
  );
}

export function BuyBar({
  item,
  labels,
  quoteHref,
}: {
  item: Mini;
  labels: { add: string; added: string; minQty: string; quote: string };
  quoteHref: string;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(item.minQty || 1);
  const [done, setDone] = useState(false);

  return (
    <div className="buy-row">
      <div className="qty">
        <button type="button" onClick={() => setQty((value) => Math.max(item.minQty || 1, value - 1))} aria-label="minus">
          −
        </button>
        <input
          value={qty}
          onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
          inputMode="numeric"
          aria-label="quantity"
        />
        <button type="button" onClick={() => setQty((value) => value + 1)} aria-label="plus">
          +
        </button>
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          add(
            {
              id: item.id,
              slug: item.slug,
              sku: item.sku,
              name: item.name,
              brand: item.brand,
              price: item.price,
              unit: item.unit,
              minQty: item.minQty,
              icon: item.icon,
              image: item.image,
            },
            qty,
          );
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        }}
      >
        {done ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
        {done ? labels.added : labels.add}
      </button>
      <a className="btn btn-outline" href={quoteHref}>
        {labels.quote}
      </a>
    </div>
  );
}
