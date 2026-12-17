"use client";
import React, { useState } from "react";
import { SearchBar } from "@/components/search-bar";
import {
  useGetAllProduct,
  useGetMenuByProductIds,
} from "@/hooks/queries/use-product";
import { DataState } from "@/components/common/data-state";
import ProductItem from "./product-item";
import { AddProductPageView } from "../views";

export default function ProductList() {
  const [searchDrink, setSearchDrink] = useState<string | null>(null);
  const { data: drinks, isLoading } = useGetAllProduct({
    searchText: searchDrink!,
  });

  const { data: menuGroup } = useGetMenuByProductIds(
    drinks?.data?.map((item) => item.id) || [],
  );
  return (
    <section className="space-y-5">
      <SearchBar
        className="h-10 max-w-full border-[1.5px]"
        handleKeyDown={(value) => setSearchDrink(value)}
        handleOnChange={(value) => {
          if (!value.trim()) setSearchDrink(null);
          else if (value === "/all") {
            setSearchDrink("/all");
          }
          setSearchDrink(value);
        }}
        debounceTime={500}
      />

      <details className="w-full mb-10 relative">
        <summary className="text-blue-400 float-end">New Product</summary>
        <AddProductPageView />
      </details>

      <div className="">
        <DataState isLoading={isLoading} isEmpty={drinks?.data.length === 0} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {drinks?.data?.map((item) => (
            <ProductItem
              key={item.id}
              product={item}
              onChangeStatus={(id, is_active) => console.log(id, is_active)}
              menus={menuGroup?.data?.get(item.id) || []}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
