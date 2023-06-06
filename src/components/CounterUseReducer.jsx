import React, { useReducer } from 'react'

const initialState = { count: 1 };

function reducer(state, action) {
    switch(action.type) {
        case 'increment':
            return { count: state.count + 1};
    case 'reset':
    return { count: 0 };
    default:
        return state;
} 
}

function CounterUseReducer() {
    const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
        <h3>{state.count}</h3>
        <button onClick={() => dispatch({ type: 'increment' })}>+</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  )
}

export default CounterUseReducer