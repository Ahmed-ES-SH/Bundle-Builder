// step-content.tsx

import type { steps } from "../types/step.type";
import ExtraProtection from "./ExtraProtection";
import PlansGrid from "./PlansGrid";
import ProductsGrid from "./ProductsGrid";
import SensorsGrid from "./SensorsGrid";

export const stepComponents = {
  step_1: ProductsGrid,
  step_2: PlansGrid,
  step_3: SensorsGrid,
  step_4: ExtraProtection,
} satisfies Record<steps, React.ComponentType>;
