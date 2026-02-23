import React, { useReducer } from 'react';
import TotalDisplay from './components/TotalDisplay.jsx';
import CalcButton from './components/CalcButton.jsx';
import reducer, { initialState } from './store/reducers/reducers.jsx';
import {
  applyNumber,
  changeOperation,
  clearDisplay,
  equals,
  addToMemory,
  memoryClear,
  memoryRecall,
} from './store/actions/actions.jsx';

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const handleClick = (e) => {
    dispatch(applyNumber(e.target.value));
  };
  const handleOpClick = (e) => {
    dispatch(changeOperation(e.target.value));
  };
  const handleClearClick = (e) => {
    dispatch(clearDisplay(e.target.value));
  };
  const handleEquals = (e) => {
    dispatch(equals(e.target.value));
  };

  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-dark">
        <span className="navbar-brand"> Reducer Challenge</span>
      </nav>

      <div className="container row mt-5">
        <div className="col-md-12 d-flex justify-content-center">
          <form name="Cal">
            <TotalDisplay value={state.total} />
            <div className="row details">
              <span id="operation">
                <b>Operation:</b> {state.operation}
              </span>
              <span id="memory">
                <b>Memory:</b> {state.memory}
              </span>
            </div>
            <div className="row">
              <CalcButton
                value={'M+'}
                onClick={() => {
                  dispatch(addToMemory());
                }}
              />
              <CalcButton
                value={'MR'}
                onClick={() => {
                  dispatch(memoryRecall());
                }}
              />
              <CalcButton
                value={'MC'}
                onClick={() => {
                  dispatch(memoryClear());
                }}
              />
            </div>
            <div className="row">
              <CalcButton value={1} onClick={handleClick} />
              <CalcButton value={2} onClick={handleClick} />
              <CalcButton value={3} onClick={handleClick} />
            </div>

            <div className="row">
              <CalcButton value={4} onClick={handleClick} />
              <CalcButton value={5} onClick={handleClick} />
              <CalcButton value={6} onClick={handleClick} />
            </div>

            <div className="row">
              <CalcButton value={7} onClick={handleClick} />
              <CalcButton value={8} onClick={handleClick} />
              <CalcButton value={9} onClick={handleClick} />
            </div>
            <div className="row">
              <CalcButton value={'+'} onClick={handleOpClick} />
              <CalcButton value={0} onClick={handleClick} />
              <CalcButton value={'-'} onClick={handleOpClick} />
            </div>
            <div className="row">
              <CalcButton value={'*'} onClick={handleOpClick} />
              <CalcButton value={'/'} onClick={handleOpClick} />
              <CalcButton value={'CE'} onClick={handleClearClick} />
            </div>

            <div className="row eq_button">
              <CalcButton value={'='} onClick={handleEquals} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
