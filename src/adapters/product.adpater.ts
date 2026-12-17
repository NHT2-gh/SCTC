import { Menu, GroupedProductMenu } from "@/types/menu";
import { Product } from "@/types/product";

export interface ProductMenuByProductIds {
  id: string;
  product: Product;
  menu: Menu;
}

export type MenuInfo = {
  menu_items_id: string;
  menu: Menu;
};

export const ProductGroupedMenuAdapter = (
  data: ProductMenuByProductIds[],
): Map<string, MenuInfo[]> => {
  const grouped = new Map<string, MenuInfo[]>();

  data.forEach(({ product, menu, id }) => {
    const existing = grouped.get(product.id);

    if (existing) {
      existing.push({ menu_items_id: id, menu: menu });
    } else {
      grouped.set(product.id, [{ menu_items_id: id, menu: menu }]);
    }
  });

  return grouped;
};
