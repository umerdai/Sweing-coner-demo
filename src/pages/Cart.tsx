// React import not required with new JSX transform
import { useCart } from '../lib/cart';

export default function CartPage() {
  const { items, total, remove, checkout } = useCart();

  const handleCheckout = async () => {
    try {
      const res = await checkout();
      alert('Order created: ' + (res && (res.id || res._id) ? (res.id || res._id) : JSON.stringify(res)));
    } catch (err: unknown) {
      let msg = String(err);
      if (err && typeof err === 'object' && 'message' in err) {
        const m = (err as { message?: unknown }).message;
        if (typeof m === 'string') msg = m;
      }
      alert('Checkout failed: ' + msg);
    }
  };

  if (!items.length) return <div className="p-6">Your cart is empty.</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Cart</h2>
      <ul className="space-y-4">
        {items.map((it) => (
          <li key={it.productKey} className="flex items-center justify-between">
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-muted-foreground">{it.qty} × ${it.price.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="font-semibold">${(it.qty * it.price).toFixed(2)}</div>
              <button className="text-red-500" onClick={() => remove(it.productKey)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-semibold">Total: ${total.toFixed(2)}</div>
        <button className="btn btn-primary" onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
}
