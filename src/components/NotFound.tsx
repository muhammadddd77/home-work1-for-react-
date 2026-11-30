import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-gray-500">Page Not Found</p>

      <Button onClick={() => navigate("/")}>
        Back to Home
      </Button>
    </div>
  );
};

export default NotFound;