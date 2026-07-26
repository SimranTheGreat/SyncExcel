import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store/reducers/CounterReducer";

export default function Home() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to Home Page
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          Counter Value: <span className="font-semibold text-blue-600">{count}</span>
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => dispatch(decrement())}
            className="px-5 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
          >
            Decrement
          </button>

          <button
            onClick={() => dispatch(increment())}
            className="px-5 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}