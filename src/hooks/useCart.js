import { products } from "../data/products";
import useStoredState from "./useStoredState";

// O carrinho guarda só ids e quantidades; nome e preço vêm sempre do catálogo.
export default function useCart() {
  const [entries, setEntries] = useStoredState("biagifts:cart", []);

  const items = entries.flatMap((entry) => {
    const product = products.find((p) => p.id === entry.productId);
    if (!product) return [];
    const size = product.sizes?.find((s) => s.id === entry.sizeId);
    return [
      {
        ...entry,
        key: `${entry.productId}:${entry.sizeId ?? ""}`,
        product,
        size,
        unitPrice: product.price + (size?.extra ?? 0),
      },
    ];
  });

  const isSame = (a, productId, sizeId) =>
    a.productId === productId && a.sizeId === sizeId;

  const add = (productId, sizeId) =>
    setEntries((list) =>
      list.some((e) => isSame(e, productId, sizeId))
        ? list.map((e) =>
            isSame(e, productId, sizeId) ? { ...e, quantity: e.quantity + 1 } : e
          )
        : [...list, { productId, sizeId, quantity: 1 }]
    );

  const setQuantity = (productId, sizeId, quantity) =>
    setEntries((list) =>
      list.map((e) =>
        isSame(e, productId, sizeId) ? { ...e, quantity: Math.max(1, quantity) } : e
      )
    );

  const remove = (productId, sizeId) =>
    setEntries((list) => list.filter((e) => !isSame(e, productId, sizeId)));

  const clear = () => setEntries([]);

  return {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: items.reduce((n, i) => n + i.unitPrice * i.quantity, 0),
    totalWeightGrams: items.reduce(
      (w, i) => w + (i.product.weightGrams ?? 150) * i.quantity,
      0
    ),
    add,
    setQuantity,
    remove,
    clear,
  };
}
