import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReceiptText } from "lucide-react";
import { APP_ROUTES } from "@/config/app-routes";
import { useOrderHistory } from "@/hooks/use-order";
import { _product_setting } from "@/_mocks/_setting/_product_detal_setting";

export default function CurrentOrders() {
  const { activeOrders } = useOrderHistory();
  if (!activeOrders || activeOrders.length === 0) return null;

  return (
    <div
      slot="bottom"
      className="flex items-center w-fit mx-auto fixed bottom-5 left-1/2 transform -translate-x-[50%] z-[100] rounded-3xl px-7 [&_button]:-ml-4"
    >
      {activeOrders.map((item) => (
        <Link
          key={item.order_id}
          target="_blank"
          href={APP_ROUTES.GUEST.ORDER.VIEW(item.tracking_order)}
        >
          <button
            style={
              {
                "--order-count": `"${item.order_items_count}"`,
              } as React.CSSProperties
            }
            className={cn(
              "text-black bg-amber-200 w-fit group z-10 relative mt-1.5 shadow-2xl rounded-xl p-2 transition-colors duration-300",
              "before:absolute before:-top-2 before:right-0 before:content-[var(--order-count)] before:text-xs before:text-black before:size-4 before:rounded-full before:bg-amber-50 before:flex before:items-center before:justify-center",
            )}
          >
            <ReceiptText />
          </button>
        </Link>
      ))}
    </div>
  );
}
