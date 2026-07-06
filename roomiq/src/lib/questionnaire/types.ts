export type AreaKey =
  | "living"
  | "master"
  | "kitchen"
  | "bath"
  | "guest"
  | "study"
  | "kids"
  | "balcony";

export type StyleKey =
  | "japandi"
  | "nordic"
  | "modern"
  | "industrial";

export type QuestionnaireState = {
  size: number;              // 坪 · 10..60
  areas: AreaKey[];
  style: StyleKey | null;
  budget: number;            // TWD, e.g. 1_200_000
};

export type QuestionnaireAction =
  | { type: "SET_SIZE"; value: number }
  | { type: "TOGGLE_AREA"; value: AreaKey }
  | { type: "SELECT_ALL_AREAS"; all: AreaKey[] }
  | { type: "SET_STYLE"; value: StyleKey }
  | { type: "SET_BUDGET"; value: number }
  | { type: "RESET" };

export const INITIAL_STATE: QuestionnaireState = {
  size: 28,
  areas: ["living", "master", "kitchen", "bath"],
  style: null,
  budget: 1_200_000,
};
