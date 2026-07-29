import type { steps } from "../../types/step.type";
import ExtraProtection from "../product/ExtraProtection";
import PlansGrid from "./PlansGrid";
import ProductsGrid from "../product/ProductsGrid";
import SensorsGrid from "../product/SensorsGrid";

export const stepComponents = {
  step_1: ProductsGrid,
  step_2: PlansGrid,
  step_3: SensorsGrid,
  step_4: ExtraProtection,
} satisfies Record<steps, React.ComponentType>;
