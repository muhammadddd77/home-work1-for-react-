import { useCallback, useEffect, useState } from "react";
import TodoStats from "@/components/TodoStats";
import InfiniteScroll from "@/components/InfiniteScroll";
import { useDeleteTodosMutation, useGetTodosQuery } from "@/api/todosApi";
import TodoModal from "@/components/TodoModal";
import TodoCard from "@/components/TodoCard";
import type { Todo } from "@/types/todo";

function Home() {
  const [page, setPage] = useState(1);
  const [todos, setTodos] = useState<Todo[]>([]);

  const { currentData, isLoading, isError, isFetching } = useGetTodosQuery({ page, pageSize: 6 });
  const [deleteFn] = useDeleteTodosMutation();

  const [open, setOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    if (currentData?.data) {
      setTodos((prev) => {
        if (page === 1) return currentData.data;
        return [...prev, ...currentData.data.filter((todo) => !prev.some((e) => e.id === todo.id))];
      });
    }
  }, [currentData, page]);

  const handleLoadMore = useCallback(() => {
    if (currentData && page < currentData.totalPages && !isFetching) {
      setPage((prev) => prev + 1);
    }
  }, [currentData, page, isFetching]);

  function handleAdd() {
    setSelectedTodo(null);
    setOpen(true);
  }

  function handleEdit(todo: Todo) {
    setSelectedTodo(todo);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
    setSelectedTodo(null);
  }

  async function handleDelete(id: number) {
    setDeletingId(id);

    try {
      await deleteFn(id).unwrap();
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error);
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) return <h1 className="p-10 text-center">Loading...</h1>;
  if (isError && page === 1) return <h1 className="p-10 text-center text-red-500">Error loading todos!</h1>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Todo List</h1>
          <button onClick={handleAdd} className="rounded-lg bg-blue-600 px-5 py-2 text-white">Add Todo</button>
        </div>

        <TodoStats />
        <TodoModal open={open} todo={selectedTodo} onClose={handleClose} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} onDelete={handleDelete} onEdit={handleEdit} isDeleting={deletingId === todo.id} />
          ))}
        </div>

        {isError && <p className="py-4 text-center text-red-500">Error loading todos!</p>}

        <InfiniteScroll hasMore={Boolean(currentData && page < currentData.totalPages)} isLoading={isFetching} onLoadMore={handleLoadMore} />
      </div>
    </div>
  );
}

export default Home;