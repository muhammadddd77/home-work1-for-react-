import T from "@/i18n/T";

type Props = {
  kicker: string;
  title: string;
  serif: string;
  text?: string;
};

const SectionTitle = ({ kicker, title, serif, text }: Props) => {
  return (
    <div className="reveal section-title">
      <div>
        <p className="kicker"><T>{kicker}</T></p>
        <h2 className="heading"><T>{title}</T></h2>
        <p className="heading-serif"><T>{serif}</T></p>
      </div>
      {text && (
        <p className="max-w-sm text-lg text-muted">
          <T>{text}</T>
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
