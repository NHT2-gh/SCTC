import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Menu } from "@/types/menu";
import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/format-data";
import React from "react";
import Image from "next/image";
import { APP_ROUTES } from "@/config/app-routes";
import Link from "next/link";
import { MenuInfo } from "@/adapters/product.adpater";
import { useDeleteProduct } from "@/hooks/queries/use-product";
import { showToast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import { DollarSignIcon } from "lucide-react";

interface ProductItemProps {
  product: Product;
  menus: MenuInfo[];
  className?: string;
  onChangeStatus: (id: string, is_active: boolean) => void;
}

export default function ProductItem({
  product,
  menus,
  className,
  onChangeStatus,
}: ProductItemProps) {
  const deleteProduct = useDeleteProduct();

  const handleDeleteProduct = async () => {
    try {
      const response = await deleteProduct.mutateAsync(product.id);
      if (response.success)
        showToast.success({ title: `Xoá thành công ${product.name}` });
    } catch (error) {
      showToast.error({ title: `Xoá thất bại ${product.name}` });
    }
  };
  return (
    <article
      className={cn(
        "space-y-2 max-w-full mb-3 flex flex-col items-end justify-between p-2 bg-orange-50 rounded-xl  dark:bg-black/50 dark:text-white",

        className,
      )}
    >
      <div className="w-full flex gap-3">
        <Image
          src={
            product.image_url &&
            product.image_url.length > 0 &&
            product.image_url[0].trim()
              ? product.image_url[0]
              : "/images/logo/logo-text-1.webp"
          }
          alt={product.name}
          width={40}
          height={40}
          className="aspect-square object-contain rounded-xl size-[3.125rem]"
        />
        <div className="space-y-2 grow">
          <h5 className="font-medium leading-tight line-clamp-2">
            {product.name}
          </h5>
          <p className="text-xs text-gray-600 line-clamp-1">
            {product.description || "Chưa có mô tả"}
          </p>
          <span className="text-sm flex items-center gap-1 text-brand-600">
            {formatCurrency(product.selling_price)}
            <p className="text-sm text-emerald-600 flex items-center gap-0.5">
              (<DollarSignIcon size={14} />
              {formatCurrency(product.selling_price - product.cost)} )
            </p>
          </span>
        </div>

        <Button size="sm" variant="outline" onClick={handleDeleteProduct}>
          Delete
        </Button>
      </div>

      <div className="w-full flex items-center justify-between gap-3">
        <div className="grow">
          {menus.map((item) => (
            <Link
              key={item.menu_items_id}
              className="capitalize block w-fit text-xs p-2 rounded-xl bg-brand-100"
              href={APP_ROUTES.ADMIN.MENUS.ITEMS.DETAIL(
                item.menu.id,
                item.menu_items_id,
              )}
            >
              <span className="w-fit">{item.menu.name}</span>
            </Link>
          ))}
        </div>

        <Switch
          type="switch"
          handleOnChange={() => onChangeStatus(product.id, !product.is_active)}
          value={product.is_active}
        />
      </div>
    </article>
  );
}
