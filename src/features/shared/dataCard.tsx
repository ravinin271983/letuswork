import "./dataCard.css";
interface CardProps<T> {
  item: T;
  renderContent: (item: T) => React.ReactNode;
}

const Card = <T,>(props: CardProps<T>) => {
  return (
    <div className="data-card">{props.renderContent(props.item)}</div>
  );
}
export default Card;