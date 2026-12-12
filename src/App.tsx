import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const Home = lazy(() => import("./Home/Home"));

// Zustand
const LocalZustand = lazy(
  () => import("./components/localZustand/LocalZustand"),
);

const AsyncZustand = lazy(
  () => import("./components/asyncZustand/AsyncZustand"),
);

// Redux
const LocalRedux = lazy(() => import("./components/localRedux/LocalRedux"));

const AsyncRedux = lazy(() => import("./components/asyncRedux/AsyncRedux"));

// Jotai
const LocalJotai = lazy(() => import("./components/localJotai/LocalJotai"));

const AsyncJotai = lazy(() => import("./components/asyncJotai/AsyncJotai"));

function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/zustand/local" element={<LocalZustand />} />

          <Route path="/zustand/async" element={<AsyncZustand />} />

          <Route path="/redux/local" element={<LocalRedux />} />

          <Route path="/redux/async" element={<AsyncRedux />} />

          <Route path="/jotai/local" element={<LocalJotai />} />

          <Route path="/jotai/async" element={<AsyncJotai />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App