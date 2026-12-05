import React, { useEffect, useState } from "react";
import Modal, { ModalProps } from "@/components/ui/modal/modal";
import { useForm } from "react-hook-form";
import {
  productRecipeItemsValidationSchema,
  ProductRecipeItemsValidationSchema,
  ProductRecipeItemValidationSchema,
} from "@/schemas/validation/recipe.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { diffArray } from "@/utils/diff-array";
import Form from "@/components/form/Form";
import { ProductRecipeVersion } from "@/types/product";
import {
  useDeleteProductRecipeItem,
  useGetProductRecipeDetail,
  useUpsertProductRecipeItem,
  useUpsertProductRecipeVersion,
} from "@/hooks/queries/use-product";
import { AddProductRecipeItemsForm, ProductRecipeItemsList } from "..";
import { formatCurrency } from "@/utils/format-data";
import { FormField } from "@/components/form";
import { CheckCircle2, X } from "lucide-react";
import { mapErrorToMessage } from "@/lib/error/app-error";
import { RequestState } from "@/types/common";
import { ItemStateMap, useItemState } from "@/hooks/use-item-state";
import BoxResult from "@/components/common/data-state/box_result";

enum StateKey {
  updateRecipeProduct = "update-recipe-product",
  updateInfoRecipt = "update-info-recipt",
}

export default function ModalProductRecipeEdit({
  isOpen,
  onClose,
  currentRecipe,
}: Omit<ModalProps, "children"> & {
  currentRecipe: ProductRecipeVersion;
}) {
  const [currentId, setCurrentId] = useState(currentRecipe.id);
  // const [itemStateMap, setItemStateMap] = useState<ItemStateMap<RequestState>>(
  //   new Map(),
  // );
  const { setState, setValue, getState, hasState } =
    useItemState<RequestState>();
  const { data: recipeItems, refetch } = useGetProductRecipeDetail(currentId);
  const upsertProductRecipeVersion = useUpsertProductRecipeVersion();
  const upsertRecipeItems = useUpsertProductRecipeItem();
  const deleteRecipeItems = useDeleteProductRecipeItem();
  const productRecipeItems = useForm<ProductRecipeItemsValidationSchema>({
    resolver: zodResolver(productRecipeItemsValidationSchema),
    defaultValues: {
      recipe_items: recipeItems?.data || [],
      note: currentRecipe.note || "",
    },
    mode: "onChange",
  });

  const {
    formState: { isDirty, dirtyFields },
    setValue: formSetValue,
    handleSubmit,
  } = productRecipeItems;

  useEffect(() => {
    setCurrentId(currentRecipe.id);
  }, [currentRecipe]);

  useEffect(() => {
    formSetValue("recipe_items", recipeItems?.data || []);
  }, [recipeItems]);

  const onSubmit = async (data: ProductRecipeItemsValidationSchema) => {
    if (dirtyFields.recipe_items && recipeItems?.data) {
      const diffComponentItems = diffArray<ProductRecipeItemValidationSchema>({
        initial: recipeItems?.data,
        current: data.recipe_items,
        dirtyFields: dirtyFields.recipe_items,
      });
      if (
        diffComponentItems.upsert.length > 0 ||
        diffComponentItems.deleted.length > 0
      ) {
        setState(StateKey.updateRecipeProduct, {
          isEditting: true,
          message: "Đang cập nhật công thức",
        });

        if (diffComponentItems.upsert.length > 0) {
          try {
            const res = await upsertRecipeItems.mutateAsync({
              id: currentRecipe.id,
              data: diffComponentItems.upsert,
            });

            if (res.success) {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: true,
                message: `Đã cập nhật ${diffComponentItems.upsert.length} thành phần trong công thức`,
              });
            } else {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: false,
                isError: true,

                message: `Không thể  ${diffComponentItems.upsert.length} thành phần trong công thức`,
              });
            }
          } catch (error) {
            {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: false,
                isError: true,

                message: `Có lỗi xảy ra trong quá trình cập nhật. Thử lại sau`,
              });
            }
          } finally {
            setValue(StateKey.updateRecipeProduct, "isProgressing", false);
          }
        }
        if (diffComponentItems.deleted.length > 0) {
          setState(StateKey.updateRecipeProduct, {
            isEditting: true,
            message: "Đang tiến hành xoá thành phần trong công thức",
          });

          try {
            const res = await deleteRecipeItems.mutateAsync(
              diffComponentItems.deleted,
            );

            if (res.success) {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: true,
                message: `Xoá thành công ${diffComponentItems.deleted.length} thành phần trong công thức`,
              });
            } else {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: false,
                isError: true,

                message: `Không thể xoá ${diffComponentItems.deleted.length} thành phần trong công thức`,
              });
            }
          } catch (error) {
            {
              setState(StateKey.updateRecipeProduct, {
                isSuccess: false,
                isError: true,

                message: `Có lỗi xảy ra trong quá trình xoá. Thử lại sau`,
              });
            }
          } finally {
            setValue(StateKey.updateRecipeProduct, "isProgressing", false);
          }
        }
      } else
        setState(StateKey.updateRecipeProduct, {
          isEditting: false,
          isSuccess: false,
        });

      await refetch();
    }

    if (dirtyFields.note) {
      setState(StateKey.updateInfoRecipt, {
        isProgressing: true,
      });

      try {
        const res = await upsertProductRecipeVersion.mutateAsync({
          id: currentRecipe.id,
          note: data.note,
          product_id: currentRecipe.products.id,
        });

        if (res.success) {
          setState(StateKey.updateInfoRecipt, {
            isSuccess: true,
            message: `Đã cập nhật ghi chú`,
          });
        } else {
          setState(StateKey.updateInfoRecipt, {
            isSuccess: false,
            isError: true,
            message: `Cập nhật thất bại ghi chú`,
          });
        }
      } catch (error) {
        setState(StateKey.updateInfoRecipt, {
          isSuccess: false,
          isError: true,
          message: mapErrorToMessage(error),
        });
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="md:max-w-[60rem]">
      <h3 className="text-xl font-bold text-brand-700 mb-4">
        Công thức {currentRecipe.products.name} v{currentRecipe.version_number}
      </h3>
      <FormProvider {...productRecipeItems}>
        <Form className="block space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <ProductRecipeItemsList />
          <p className="block font-semibold float-right">
            Total Cost: {formatCurrency(currentRecipe.cost)}
          </p>

          <div className="space-y-2">
            <FormField
              form={productRecipeItems}
              field={{
                name: "note",
                label: "Note",
                type: "textarea",
                placeholder: "Enter note...",
              }}
            />
          </div>
          {hasState(StateKey.updateRecipeProduct) && (
            <BoxResult
              title="Result"
              state={getState(StateKey.updateRecipeProduct)!}
            />
          )}
          {hasState(StateKey.updateInfoRecipt) && (
            <BoxResult state={getState(StateKey.updateInfoRecipt)!} />
          )}

          <Button
            type="submit"
            disabled={!isDirty}
            className="mt-4 ml-auto block"
          >
            Save Changes
          </Button>
        </Form>

        <div className="rounded mt-10 space-y-4 border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
          <h4 className="font-bold text-brand-700">Add Recipe Items</h4>
          <AddProductRecipeItemsForm
            productRecipeVersionId={currentRecipe.id}
          />
        </div>
      </FormProvider>
    </Modal>
  );
}
