import { createStore, combineReducers } from "redux";
import counterReducer from './reducers/CounterReducer'

const rootReducer = combineReducers({
  counter: counterReducer,
});

const store = createStore(rootReducer);

export default store;