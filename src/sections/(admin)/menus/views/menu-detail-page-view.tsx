"use client";
import React, { useCallback, useState } from "react";
import Link from "next/link";
import {
  useAddMenuItems,
  useDeleteMenuItems,
  useGetMenuDetail,
} from "@/hooks/queries/use-menu";
import { MainContainer } from "@/components/common/page-layout";
import { ProductCard, DrinksSearchBox } from "../components";
import { diffBasicArray } from "@/utils/diff-array";
import { showToast } from "@/lib/toast";
import { mapErrorToMessage } from "@/lib/error/app-error";
import { Button } from "@/components/ui/button";
import { LayoutIcon } from "lucide-react";
import { APP_ROUTES } from "@/config/app-routes";

interface MenuDetailProps {
  id: string;
}

export default function MenuDetailPageView({ id }: MenuDetailProps) {
  const { data: menuItems, isLoading, refetch } = useGetMenuDetail(id);
  const addMenuItems = useAddMenuItems();
  const deleteMenuItems = useDeleteMenuItems();
  const [resultItemsSearch, setResultItemsSearch] = useState<string[]>(
    menuItems?.data.map((item) => item.id) || [],
  );

  const handUpdateItems = useCallback(
    async (ids: string[]) => {
      const originalArray =
        menuItems?.data && menuItems?.data?.length > 0
          ? menuItems?.data.map((item) => {
              return item.product.id;
            })
          : undefined;

      if (originalArray) {
        const { added, removed } = diffBasicArray<string>(originalArray, ids);
        if (added && added.length > 0) {
          try {
            const resultAdd = await addMenuItems.mutateAsync({
              menuId: id,
              ids: added,
            });
            if (resultAdd.success) {
              showToast.success({
                title: `Đã thêm ${added.length} sản phẩm ra khỏi menu thành công`,
              });
            }
          } catch (error) {
            showToast.error({
              title: "Thất bại",
              description: mapErrorToMessage(error),
            });
          }
        }
        if (removed && removed.length > 0) {
          try {
            const resultDelete = await deleteMenuItems.mutateAsync({
              productIds: removed,
              menuId: id,
            });
            if (resultDelete.success) {
              showToast.success({
                title: `Đã xoá ${removed.length} sản phẩm ra khỏi menu thành công`,
              });
            }
          } catch (error) {
            showToast.error({
              title: "Thất bại",
              description: mapErrorToMessage(error),
            });
          }
        }
        refetch();
      }
    },
    [menuItems],
  );

  return (
    <MainContainer
      title={"Thiết lập Menu"}
      links={[
        {
          label: "Quản lý menu",
          href: APP_ROUTES.ADMIN.MENUS.BASE,
        },
      ]}
    >
      <div className="md:flex md:gap-10 md:justify-between space-y-5">
        {!isLoading && menuItems?.data && (
          <DrinksSearchBox
            itemsIds={menuItems?.data.map((item) => {
              return item.product.id;
            })}
            onSelectedItems={(ids) => {
              handUpdateItems(ids);
            }}
            onChange={(ids) => setResultItemsSearch(ids)}
          />
        )}

        <Link href={APP_ROUTES.ADMIN.MENUS.LAYOUTS(id)}>
          <Button>
            <LayoutIcon />
            Thiết lập Layout Menu
          </Button>
        </Link>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {resultItemsSearch?.length > 0 &&
          menuItems?.data
            ?.filter((item) => resultItemsSearch?.includes(item.product.id))
            ?.map((item) => (
              <ProductCard
                key={item.id}
                menuItemInfo={item}
                product={item.product}
              />
            ))}
      </section>
    </MainContainer>
  );
}
