"use client";
import React, { useMemo, useRef, useState } from "react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  useDeleteIngredient,
  useEditIngredient,
  useIngredients,
} from "@/hooks/queries/use-ingredient";
import { TableHeader, TableTitle } from "@/components/table";
import { ColumnDef } from "@/components/table/table-header";
import { SearchBar } from "@/components/search-bar";
import { formatCurrency } from "@/utils/format-data";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import {
  ingredientValidationSchema,
  IngredientValidationSchema,
} from "@/schemas/validation/ingredient.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IngredientCategoryType,
  MapTextIngredientCategoryType,
  UnitType,
} from "@/types/ingredient";
import { Edit2Icon, Save, Trash } from "lucide-react";
import { FormField } from "@/components/form";
import Form from "@/components/form/Form";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const columns: ColumnDef[] = [
  { key: "code", title: "Mã", isHiddenOnMobile: true },
  { key: "categoryName", title: "Danh mục" },
  { key: "name", title: "Tên" },
  { key: "purchase_quantity", title: "SL mua" },
  { key: "purchase_price", title: "Giá mua" },
  { key: "yield_percentage", title: "% Thu hồi" },
  { key: "cost_per_unit", title: "Giá cost / đơn vị" },
  { key: "notes", title: "Ghi chú" },
  { key: "action", title: "" },
];

export default function IngredientsTable() {
  const [searchText, setSearchText] = useState<string | undefined>(undefined);
  const {
    data: ingredientsData,
    isLoading: isLoadingIngredients,
    isError: isErrorIngredient,
  } = useIngredients({ searchText: searchText });
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [editIngredientIndex, setEditIngredientIndex] = useState<number>();
  const updateIngredient = useEditIngredient();
  const deleteIngredient = useDeleteIngredient();
  const editIngredient = useMemo(() => {
    if (typeof editIngredientIndex === "number")
      return ingredientsData?.data[editIngredientIndex];
    else return undefined;
  }, [ingredientsData?.data, editIngredientIndex]);

  const editForm = useForm<IngredientValidationSchema>({
    resolver: zodResolver(ingredientValidationSchema),
    defaultValues: {
      name: editIngredient?.name || "",
      category_code:
        (editIngredient?.category_code as IngredientCategoryType) ||
        IngredientCategoryType.OTHER,
      purchase_price: editIngredient?.purchase_price || 0,
      yield_percentage: editIngredient?.yield_percentage || 0,
      unit: editIngredient?.unit || UnitType.gram,
      purchase_quantity: editIngredient?.purchase_quantity || 0,
      notes: editIngredient?.notes || "",
      cost_per_unit: editIngredient?.cost_per_unit || 0,
    },
  });

  const { handleSubmit, setValue } = editForm;

  const onSubmit = async (data: IngredientValidationSchema) => {
    try {
      const result = await updateIngredient.mutateAsync(data);
      if (result.success) {
        showToast.success({
          title: "Cập nhật nguyên liệu thành công",
          description: "Đã cập nhật thông tin nguyên liệu",
        });
        setEditIngredientIndex(undefined);
      }
    } catch (error) {
      showToast.error({
        title: "Lỗi hệ thống",
        description: "Vui lòng thử lại",
      });
    }
  };

  const handleDeleteIngredient = async (id: string) => {
    try {
      const result = await deleteIngredient.mutateAsync(id);
      if (result.success) {
        showToast.success({
          title: "Xóa nguyên liệu thành công",
          description: "Đã xóa nguyên liệu",
        });
      }
    } catch (error) {
      showToast.error({
        title: "Lỗi hệ thống",
        description: "Vui lòng thử lại",
      });
    }
  };

  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-xl">
      <Form className="!grid-cols-1" onSubmit={handleSubmit(onSubmit)}>
        <SearchBar
          ref={searchInputRef}
          handleKeyDown={(value) => {
            setSearchText(value);
          }}
          handleOnChange={(value) => {
            if (!value.trim()) setSearchText(undefined);
          }}
          className="absolute right-4 top-4 max-w-[200px] md:top-5 md:max-w-[500px]"
        />

        <Table
          title="Bảng nguyên liệu"
          isLoading={isLoadingIngredients}
          isError={isErrorIngredient}
          className="max-h-[80vh]"
        >
          <TableHeader columns={columns} />
          <TableBody className="max-h-[50vh]">
            {ingredientsData?.data.map((ingredient, index) => (
              <TableRow
                key={ingredient.id}
                className={cn(
                  "[&_td]:min-w-[80px]",
                  index === editIngredientIndex ? "bg-blue-50" : "",
                )}
              >
                <TableCell className="!min-w-[100px]">
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "text",
                        placeholder: "Mã nguyên liệu",
                        name: "code",
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.code
                  )}
                </TableCell>
                <TableCell className="!min-w-[120px]">
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "select",
                        placeholder: "Danh mục",
                        name: "category_code",
                        options: Object.values(IngredientCategoryType).map(
                          (category) => ({
                            value: category,
                            label: category,
                          }),
                        ),
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.category_code
                  )}
                </TableCell>
                <TableCell className="!min-w-[120px]">
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "text",
                        placeholder: "Tên nguyên liệu",
                        name: "name",
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.name
                  )}
                </TableCell>
                <TableCell>
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "number",
                        placeholder: "Số lượng mua",
                        name: "purchase_quantity",
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.purchase_quantity
                  )}
                </TableCell>
                <TableCell className="!min-w-[120px]">
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "number",
                        placeholder: "Giá mua",
                        name: "purchase_price",
                      }}
                      form={editForm}
                    />
                  ) : (
                    formatCurrency(ingredient.purchase_price)
                  )}
                </TableCell>
                <TableCell>
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "number",
                        placeholder: "% Thu hồi",
                        name: "yield_percentage",
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.yield_percentage + "%"
                  )}
                </TableCell>
                <TableCell>
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "number",
                        placeholder: "Giá cost / đơn vị",
                        name: "cost_per_unit",
                      }}
                      form={editForm}
                    />
                  ) : (
                    formatCurrency(ingredient.cost_per_unit)
                  )}
                </TableCell>
                <TableCell className="min-w-[140px]">
                  {index === editIngredientIndex ? (
                    <FormField
                      field={{
                        type: "text",
                        placeholder: "Ghi chú",
                        name: "notes",
                      }}
                      form={editForm}
                    />
                  ) : (
                    ingredient.notes
                  )}
                </TableCell>

                <TableCell className="flex gap-2">
                  {index === editIngredientIndex ? (
                    <Button
                      onClick={handleSubmit(onSubmit)}
                      className="w-fit h-fit"
                    >
                      <Save size={16} />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setValue("id", ingredient.id);
                        setValue("name", ingredient.name);
                        setValue("code", ingredient.code);
                        setValue("category_code", ingredient.category_code);
                        setValue(
                          "purchase_quantity",
                          ingredient.purchase_quantity,
                        );
                        setValue("purchase_price", ingredient.purchase_price);
                        setValue(
                          "yield_percentage",
                          ingredient.yield_percentage,
                        );
                        setValue("unit", ingredient.unit);
                        setValue("notes", ingredient.notes);
                        setValue("cost_per_unit", ingredient.cost_per_unit);
                        setEditIngredientIndex(index);
                      }}
                    >
                      <Edit2Icon className="size-4" />
                    </Button>
                  )}

                  <Button onClick={() => handleDeleteIngredient(ingredient.id)}>
                    <Trash size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Form>
    </div>
  );
}
