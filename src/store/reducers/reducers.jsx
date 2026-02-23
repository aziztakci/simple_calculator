import { equals } from '@vitest/expect';
import {
  APPLY_NUMBER,
  CHANGE_OPERATION,
  CLEAR_DISPLAY,
  EQUALS,
  ADD_TO_MEMORY,
  MEMORY_CLEAR,
  MEMORY_RECALL,
} from '../actions/actions.jsx';

export const initialState = {
  total: 0,
  operation: '+',
  memory: 0,
  temp: 0,
  isResult: false,
};

const calculateResult = (num1, num2, operation) => {
  const n1 = Number(num1);
  const n2 = Number(num2);
  switch (operation) {
    case '+':
      return n2 + n1;
    case '*':
      return n2 * n1;
    case '-':
      return n2 - n1;
    case '/':
      return n2 / n1;
    default:
      return;
  }
};
const reducer = (state, action) => {
  switch (action.type) {
    case APPLY_NUMBER:
      return {
        ...state,
        total:
          state.total === 0 || state.isResult
            ? action.payload.toString()
            : state.total.toString() + action.payload.toString(),
        isResult: false,
      };

    case CHANGE_OPERATION:
      return {
        ...state,
        total: 0,
        operation: action.payload,
        temp: state.total,
        isResult: false,
      };

    case CLEAR_DISPLAY:
      return {
        ...state,
        total: initialState.total,
        temp: initialState.temp,
      };

    case EQUALS:
      return {
        ...state,
        total: calculateResult(state.total, state.temp, state.operation),
        isResult: true,
      };

    case ADD_TO_MEMORY:
      return {
        ...state,
        memory: state.total,
      };

    case MEMORY_CLEAR:
      return {
        ...state,
        memory: 0,
      };

    case MEMORY_RECALL:
      return {
        ...state,
        total: state.memory,
      };

    default:
      return state;
  }
};

export default reducer;
