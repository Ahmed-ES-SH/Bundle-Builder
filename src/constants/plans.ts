import type { planType } from "../components/SelectedPlan";

export const plans: planType[] = [
  {
    id: "plan_1",
    price: 9.99,
    compareAtPrice: 12.99,
    logo: "/src/assets/images/cam-unlimited.svg",
  },
];

export const defaultPlan = plans[0];
