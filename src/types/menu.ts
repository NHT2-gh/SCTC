import { Component } from "./component";
import { Ingredient } from "./ingredient";
import { Product } from "./product";

export enum MenuEnumType {
  fixed = "Cố định",
  cocktail = "Cocktail",
  food = "Food",
}

export enum OptionType {
  topping = "topping",
  extra = "extra",
  upgrade = "upgrade",
  replace = "replace",
  ice = "ice",
  sweet = "sweet",
  alcoholic = "alcoholic",
  variant = "variant",
  other = "other",
}
export enum MenuItemStatus {
  available = "available",
  out_of_stock = "out_of_stock",
  sold_out = "sold_out",
}

export const MenuItemStatusMapText: Record<MenuItemStatus, string> = {
  [MenuItemStatus.available]: "Còn bán",
  [MenuItemStatus.out_of_stock]: "Tạm hết hàng",
  [MenuItemStatus.sold_out]: "Không bán nữa",
};

export const OptionTypeMapText: Record<OptionType, string> = {
  [OptionType.topping]: "Thêm dô cho xôm",
  [OptionType.extra]: "Chơi lớn",
  [OptionType.upgrade]: "Lên đời",
  [OptionType.replace]: "Đổi gió",
  [OptionType.ice]: "Lạnh cỡ nào",
  [OptionType.sweet]: "Ngọt cỡ nào",
  [OptionType.alcoholic]: "Mạnh cỡ nào",
  [OptionType.variant]: "Độ bự",
  [OptionType.other]: "Ngoài kịch bản",
};

export type MenuType = keyof typeof MenuEnumType;

export interface Menu {
  id: string;
  name: string;
  is_published: boolean;
  publish_at: string;
  unpublish_at: string;
  type: MenuType;
}

export interface MenuItem {
  id: string;
  menu_id: string;
  product: Product;
  is_active: boolean;
  status: MenuItemStatus;
}

export interface MenuLayoutItem {
  id: string;
  menu_item: MenuItem;
  x: number;
  y: number;
  w: number;
  h: number;
  page: number;
}

export interface MenuItemOption {
  id: string;
  price: number;
  components?: Component;
  ingredients?: Ingredient;
  option_type: OptionType;
  option_name: string;
  description?: string;
  limit: number | null;
  is_default?: boolean;
}

export interface ItemOptionDetail {
  id: string;
  option_id: string;
  menu_item_id: string;
  menu_items_options: MenuItemOption;
  menu_items: MenuItem;
  limit: number | null;
}

export interface GroupedProductMenu {
  product: Product;
  menu: Menu[];
}
