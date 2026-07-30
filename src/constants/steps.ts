import { cameraIcon, shieldIcon, networkIcon, dotsIcon } from "./icons";

import type { stepType } from "../types/step.type";

export const STEPS: stepType[] = [
  {
    id: "step_1",
    title: "Choose your Cameras",
    icon: cameraIcon,
  },
  {
    id: "step_2",
    title: "Choose your Plan",
    icon: shieldIcon,
  },
  {
    id: "step_3",
    title: "Choose your Sensors",
    icon: networkIcon,
  },
  {
    id: "step_4",
    title: "Add extra protection",
    icon: dotsIcon,
  },
];
