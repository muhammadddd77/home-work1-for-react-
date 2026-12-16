import { useGetTodoStatsQuery } from "@/api/todosApi";

function TodoStats() {
  const { data, isLoading, isError } = useGetTodoStatsQuery();

  if (isLoading) return <p>Loading stats...</p>;
  if (isError || !data) return <p>Error loading stats!</p>;

  return (
    <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-bold">Todo Statistics</h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <p className="text-gray-500">Total</p>
          <h3 className="text-2xl font-bold">{data.total}</h3>
        </div>

        <div>
          <p className="text-gray-500">Completed</p>
          <h3 className="text-2xl font-bold text-green-600">{data.completed}</h3>
        </div>

        <div>
          <p className="text-gray-500">Active</p>
          <h3 className="text-2xl font-bold text-yellow-600">{data.active}</h3>
        </div>

        <div>
          <p className="text-gray-500">Overdue</p>
          <h3 className="text-2xl font-bold text-red-600">{data.overdue}</h3>
        </div>
      </div>

      <div className="mt-5 border-t pt-4">
        <h3 className="mb-3 font-semibold">By Priority</h3>
        <div className="flex flex-wrap gap-6">
          <p>Low: {data.byPriority.low}</p>
          <p>Medium: {data.byPriority.medium}</p>
          <p>High: {data.byPriority.high}</p>
        </div>
      </div>
    </div>
  );
}

export default TodoStats;