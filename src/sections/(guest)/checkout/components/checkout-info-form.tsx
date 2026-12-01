"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { showToast } from "@/lib/toast";
import { delagothic } from "@/lib/fonts";
import Form from "@/components/form/Form";
import { useCart } from "@/hooks/use-cart";
import { useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useModal } from "@/hooks/useModal";
import { FormField } from "@/components/form";
import { Button } from "@/components/ui/button";
import { APP_ROUTES } from "@/config/app-routes";
import { useCheckout } from "@/hooks/use-checkout";
import { useOrderHistory } from "@/hooks/use-order";
import { Order, PaymentMethod } from "@/types/order";
import ModalAlert from "@/components/modal/alerts/modal-alert";
import { useFormRenderer } from "@/components/form/FormRenderer";
import { DeliveryMethod, DeliveryMethodMapText } from "@/types/checkout";
import { SingleFilterButtonGroup } from "@/components/filter/single-toggle";
import { checkoutFormSchema } from "@/schemas/form-schemas/checkout-form-schema";
import { CheckoutFormValidationType } from "@/schemas/validation/checkout.validation";
import ApplyPromotion from "./apply-promotion";
import { API_ROUTES } from "@/config/api-routes";
import { useStoreStatus } from "@/context/StoreStatusContext";

export default function CheckoutInfoForm() {
  const router = useRouter();
  const { addOrder } = useOrderHistory();
  const { items, cartSummary, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const { checkoutInfo, updateCheckout } = useCheckout();
  const modalAlert = useModal();
  const { isOpening } = useStoreStatus();

  const checkoutForm = useFormRenderer<CheckoutFormValidationType>(
    checkoutFormSchema,
    {
      customer: checkoutInfo.customer,
      delivery_method: !isOpening
        ? DeliveryMethod.pre_order
        : checkoutInfo.delivery_method
          ? checkoutInfo.delivery_method
          : DeliveryMethod.pickup_now,
      payment_method: checkoutInfo.payment_method || PaymentMethod.QR,
      note: "",
    },
  );
  const deliveryMethodValue = useWatch({
    name: "delivery_method",
    control: checkoutForm.control,
  });

  const {
    handleSubmit,
    setValue,
    getValues,
    formState: { isLoading: formIsLoading },
  } = checkoutForm;

  const onSubmit = async (data: CheckoutFormValidationType) => {
    setIsLoading(true);

    updateCheckout({
      customer: data.customer,
      delivery_method: data.delivery_method as DeliveryMethod,
      payment_method: data.payment_method as PaymentMethod,
    });

    try {
      const res = await fetch(API_ROUTES.ADMIN.ORDER.CREATE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartItems: items,
          checkoutInfo: data,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const { order: result } = (await res.json()) as { order: Order };

      if (result.tracking_order) {
        addOrder({
          order_id: result.id,
          subtotal: result.subtotal,
          status: result.status,
          order_items_count: result.order_items_count,
          tracking_order: result.tracking_order,
          pick_up_time: result.pick_up_time,
          payment_method: result.payment_method,
        });
        router.push(APP_ROUTES.GUEST.ORDER.VIEW(result.tracking_order));
        clearCart();
        setIsLoading(false);
      } else {
        throw new Error("Đặt hàng thất bại");
      }
    } catch (error) {
      showToast.error({ title: "Đặt hàng thất bại" });
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setValue("customer", checkoutInfo.customer);
  }, [checkoutInfo]);

  useEffect(() => {
    setValue(
      "delivery_method",
      !isOpening
        ? DeliveryMethod.pre_order
        : checkoutInfo.delivery_method
          ? checkoutInfo.delivery_method
          : DeliveryMethod.pickup_now,
    );
  }, [checkoutInfo.delivery_method, isOpening]);

  return (
    <div className="grow flex flex-col gap-4">
      <h2>Thông tin nhận hàng</h2>
      <SingleFilterButtonGroup
        items={Object.entries(DeliveryMethod).map(([key, value]) => ({
          value: key,
          label: DeliveryMethodMapText[value],
          disabled: DeliveryMethod.pickup_now === value && !isOpening,
        }))}
        defaultValue={useWatch({
          name: "delivery_method",
          control: checkoutForm.control,
        })}
        onChange={(value) =>
          setValue("delivery_method", value as DeliveryMethod)
        }
        className=" p-1"
      />
      <div className="grow">
        <Form onSubmit={handleSubmit(onSubmit)} className="h-full !grid-cols-2">
          {checkoutFormSchema.fields.map((field) =>
            field.name == "pickup_at" &&
            deliveryMethodValue == "pickup_now" ? null : (
              <FormField
                key={field.name}
                field={{
                  ...field,
                  required:
                    (deliveryMethodValue == DeliveryMethod.pre_order &&
                      field.name === "pickup_at") ||
                    field.required,
                }}
                form={checkoutForm}
                className={field.className}
              />
            ),
          )}
        </Form>
      </div>
      <ApplyPromotion
        subtotal={items.reduce(
          (acc, item) =>
            acc + item.menu_item.product.selling_price * item.quantity,
          0,
        )}
        products_type={items.map((item) => {
          return {
            product_type: item.menu_item.product.product_type,
          };
        })}
        cart_items={items}
      />

      <div className="w-full flex items-center gap-5 sticky bottom-[-1.5px] p-1.5">
        <Button
          disabled={isLoading || formIsLoading || cartSummary.item_count === 0}
          onClick={() => {
            if (deliveryMethodValue == DeliveryMethod.pre_order) {
              modalAlert.openModal();
            } else {
              handleSubmit(onSubmit)();
            }
          }}
          type="submit"
          className={cn(
            "flex-3  text-white py-4 px-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed",
            delagothic.className,
          )}
        >
          {isLoading || formIsLoading
            ? "Đừng có nhấn nữa đang ấy"
            : "Chính thức chốt đơn"}
        </Button>
      </div>

      {modalAlert.isOpen && (
        <ModalAlert
          isOpen={modalAlert.isOpen}
          onClose={() => modalAlert.closeModal()}
          type={"info"}
          title={"Lưu ý"}
          description={
            "Đối với những đơn hàng đặt trước, cục dàng vui lòng chờ quán gọi điện xác nhận đơn nha, nên cục dàng nhờ nghe máy nha.\nCục dàng nhớ thanh toán trước cho quán trước khi tới nhận hàng nha."
          }
          onConfirm={handleSubmit(onSubmit)}
          confirmText={"Để cục dàng nghe máy"}
        />
      )}
    </div>
  );
}
