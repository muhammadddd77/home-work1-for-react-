const Window = ({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) => {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <span className="window-dot bg-accent" />
        <span className="window-dot bg-paper/40" />
        <span className="window-dot bg-success" />
        <span className="ml-3">{title}</span>
      </div>
      {children}
    </div>
  );
};

export default Window;
