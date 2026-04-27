import { Select } from "@/components/ui";

export function PaymentMethod({ defaultValue = "cash_on_delivery" }: { defaultValue?: string }) {
  return (
    <Select
      name="payment_method"
      label="Payment method"
      defaultValue={defaultValue}
      options={[
        { label: "Cash on delivery", value: "cash_on_delivery" },
      ]}
    />
  );
}
