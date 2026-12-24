import T from "@/i18n/T";

const Loading = () => {
  return (
    <div className="section flex flex-col items-center gap-8">
      <div className="spinner" />
      <p className="kicker animate-pulse"><T>Loading</T></p>
    </div>
  );
};

export default Loading;
