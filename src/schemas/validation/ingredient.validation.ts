import { IngredientCategoryType } from "@/types/ingredient";
import { z } from "zod";

export const ingredientValidationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Tên là bắt buộc").optional(),
  code: z.string().min(1, "Mã nguyên liệu là bắt buộc").optional(),
  category_code: z.enum(IngredientCategoryType).optional(),
  purchase_quantity: z
    .number()
    .min(0, "Số lượng mua phải lớn hơn hoặc bằng 0")
    .optional(),
  unit: z.string().min(1, "Đơn vị là bắt buộc").optional(),
  purchase_price: z
    .number()
    .min(0, "Giá mua phải lớn hơn hoặc bằng 0")
    .optional(),
  yield_percentage: z.number().min(0, "% Thu hồi phải lớn hơn hoặc bằng 0"),
  notes: z.string().optional(),
  cost_per_unit: z.number().optional(),
});

export type IngredientValidationSchema = z.infer<
  typeof ingredientValidationSchema
>;
