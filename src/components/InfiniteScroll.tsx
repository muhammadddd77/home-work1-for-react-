import { useEffect, useRef } from "react";

type Props = {
  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
};

function InfiniteScroll({ hasMore, isLoading, onLoadMore }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        onLoadMore();
      }
    });

    if (bottomRef.current) observer.observe(bottomRef.current);

    return () => observer.disconnect();
  }, [onLoadMore]);

  return (
    <div ref={bottomRef} className="py-5 text-center">
      {isLoading && "Loading..."}
      {!hasMore && "All todos loaded"}
    </div>
  );
}

export default InfiniteScroll