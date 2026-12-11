import { useAtom } from "jotai";
import { countAtom } from "./counterAtom";

function Counter() {
  const [cnt, setCnt] = useAtom(countAtom);

  return (
    <div className="w-[350px] mx-auto mt-20 p-6 bg-white rounded-xl shadow-lg text-center">
      <h1 className="text-2xl font-bold mb-5">
        Jotai Counter
      </h1>

      <h1 className="text-5xl font-bold mb-6">
        {cnt}
      </h1>

      <div className="flex gap-3 justify-center">
        <button
          onClick={() => setCnt(cnt + 1)}
          className="bg-green-500 text-white px-5 py-2 rounded-lg"
        >
          +
        </button>

        <button
          onClick={() => setCnt(cnt - 1)}
          className="bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          -
        </button>

        <button
          onClick={() => setCnt(0)}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter