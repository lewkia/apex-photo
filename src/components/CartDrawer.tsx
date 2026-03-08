import { X, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cartStore";
import OrderForm from "./OrderForm";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const { items, removeItem, total } = useCart();

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[90] bg-background/60 backdrop-blur-sm" onClick={onClose} />
      )}
      <div
        className={`fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col border-l border-border bg-card transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 className="font-display text-xl font-bold uppercase text-foreground">Your Cart</h2>
          <button onClick={onClose} className="rounded-full bg-secondary p-1.5 text-secondary-foreground hover:bg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">Your cart is empty</p>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.photo.id} className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
                  <img src={item.photo.src} alt={item.photo.title} className="h-16 w-16 rounded object-cover" />
                  <div className="flex-1">
                    <h4 className="font-display text-sm font-bold text-foreground">{item.photo.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.photo.category}</p>
                    <p className="mt-1 text-sm font-bold text-primary">${item.photo.price}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.photo.id)}
                    className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold text-foreground">Total</span>
              <span className="font-display text-2xl font-bold text-primary">${total()}</span>
            </div>
            <OrderForm />
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
