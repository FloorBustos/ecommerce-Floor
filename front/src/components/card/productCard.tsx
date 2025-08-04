import { ICardProps } from "./types";

const ProductCard: React.FC<ICardProps> = ({ name, price, image }) => {
  return (
    <div className="flex flex-col min-w-[250px] min-h-[300px] items-center justify-between p-4 bg-pink-200 rounded-2xl shadow-md hover:shadow-xl hover:bg-pink-300 hover:text-white transform hover:scale-105 transition-transform duration-400 gap-[2px]">
      <h1 className="text-xl font-semibold">{name}</h1>
      <img
        className="h-auto w-full max-w-[160px] rounded-xl shadow"
        src={image}
        alt={`imagen del producto: ${name}`}  
      />
      <p className="text-lg font-medium">Price: ${price}</p>
    </div>
  );
};

export default ProductCard;
