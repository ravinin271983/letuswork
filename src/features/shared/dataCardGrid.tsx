import Card from "./dataCard";
import "./dataCardGrid.css";

interface CardGridProps<T> {
  data: T[];
  renderItem: (item: T) => React.ReactNode;
}

const CardGrid = <T,>(props: CardGridProps<T>) => {
  const { data, renderItem } = props;
  console.log('props', props);
  return (
    <div className="card-grid-container">
      {data.map((item, index) => (
        <Card key={index} item={item} renderContent={renderItem} />
      ))}
    </div>
  );
}
export default CardGrid;