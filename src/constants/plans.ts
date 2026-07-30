import type { planType } from "../types/plan.type";
import planLogo from "/src/assets/images/cam-unlimited.svg";

export const plans: planType[] = [
  {
    id: "plan_1",
    price: 9.99,
    compareAtPrice: 12.99,
    logo: planLogo,
  },
];

export const defaultPlan = plans[0];
