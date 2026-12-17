"use client";
import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/format-data";
import { Select } from "@/components/ui/select";
import { MenuItemStatus, MenuItemStatusMapText } from "@/types/menu";
import Link from "next/link";
import { useParams } from "next/navigation";
import { APP_ROUTES } from "@/config/app-routes";
import { MenuItem } from "@/types/menu";
import { useUpdateMenuItem } from "@/hooks/queries/use-menu";
import { showToast } from "@/lib/toast";
import { mapErrorToMessage } from "@/lib/error/app-error";

interface DrinkCardProps {
  menuItemInfo: Pick<MenuItem, "id" | "status">;
  product: Product;
  className?: string;
}

export default function ProductCard({
  menuItemInfo,
  product,
  className,
}: DrinkCardProps) {
  const { id } = useParams();
  const updateMenuItem = useUpdateMenuItem(id as string);
  const [status, setStatus] = useState(menuItemInfo.status);

  const handleUpdateStatus = async (id: string, value: MenuItemStatus) => {
    if (!value.trim()) return;
    try {
      const result = await updateMenuItem.mutateAsync({
        id: id,
        data: { status: value },
      });

      if (result.success) {
        showToast.success({ title: "Cập nhật thành công" });
      }
    } catch (error) {
      showToast.error({ title: "Lỗi", description: mapErrorToMessage(error) });
    }
  };

  return (
    <article
      className={cn(
        "space-y-2 max-w-full mb-3 flex flex-col items-end justify-between p-2 bg-emerald-50 rounded-xl  dark:bg-black/50 dark:text-white",
        className,
        { "bg-amber-50": status === MenuItemStatus.out_of_stock },
        { "bg-brand-50": status === MenuItemStatus.sold_out },
      )}
    >
      <Link
        href={APP_ROUTES.ADMIN.MENUS.ITEMS.DETAIL(
          id as string,
          menuItemInfo.id,
        )}
        className="w-full"
      >
        <div className="flex items-center gap-3">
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
          <div className="space-y-2">
            <h5 className="font-medium leading-tight line-clamp-2">
              {product.name}
            </h5>
            <p className="text-xs text-gray-600 line-clamp-1">
              {product.description || "Chưa có mô tả"}
            </p>
            <span className="text-sm text-brand-600">
              {formatCurrency(product.selling_price)}
            </span>
          </div>
        </div>
      </Link>

      <div className="w-full flex items-center justify-between">
        <p className="text-sm text-emerald-600">
          Profit:
          {formatCurrency(product.selling_price - product.cost)}
        </p>

        <Select
          options={Object.values(MenuItemStatus).map((item) => ({
            value: item,
            label: MenuItemStatusMapText[item],
          }))}
          value={status}
          placeholder="Trạng thái"
          type={"select"}
          handleOnChange={(value) => {
            setStatus(value as MenuItemStatus);
            handleUpdateStatus(menuItemInfo.id, value as MenuItemStatus);
          }}
        />
      </div>
    </article>
  );
}
