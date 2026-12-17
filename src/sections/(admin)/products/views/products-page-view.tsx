import React from "react";
import { MainContainer } from "@/components/common/page-layout";
import { ProductList } from "../components";
import AddProductPageView from "./add-product-page-view";

export default function ProductsPageView() {
  return (
    <MainContainer title="Products">
      <ProductList />
    </MainContainer>
  );
}
