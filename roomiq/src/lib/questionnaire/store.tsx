"use client";

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  INITIAL_STATE,
  type QuestionnaireAction,
  type QuestionnaireState,
} from "./types";

const SESSION_KEY = "roomiq.questionnaire.v1";

function reducer(
  state: QuestionnaireState,
  action: QuestionnaireAction,
): QuestionnaireState {
  switch (action.type) {
    case "SET_SIZE":
      return { ...state, size: action.value };
    case "TOGGLE_AREA": {
      const has = state.areas.includes(action.value);
      return {
        ...state,
        areas: has
          ? state.areas.filter((a) => a !== action.value)
          : [...state.areas, action.value],
      };
    }
    case "SELECT_ALL_AREAS":
      return { ...state, areas: action.all };
    case "SET_STYLE":
      return { ...state, style: action.value };
    case "SET_BUDGET":
      return { ...state, budget: action.value };
    case "RESET":
      return INITIAL_STATE;
    default:
      return state;
  }
}

type Ctx = {
  state: QuestionnaireState;
  dispatch: Dispatch<QuestionnaireAction>;
};

const QuestionnaireContext = createContext<Ctx | null>(null);

function loadFromSession(): QuestionnaireState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<QuestionnaireState>;
    return { ...INITIAL_STATE, ...parsed };
  } catch {
    return INITIAL_STATE;
  }
}

export function QuestionnaireProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE, loadFromSession);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // sessionStorage may be unavailable (private mode); non-fatal.
    }
  }, [state]);

  return (
    <QuestionnaireContext.Provider value={{ state, dispatch }}>
      {children}
    </QuestionnaireContext.Provider>
  );
}

export function useQuestionnaire() {
  const ctx = useContext(QuestionnaireContext);
  if (!ctx) {
    throw new Error(
      "useQuestionnaire must be used within QuestionnaireProvider",
    );
  }
  return ctx;
}
