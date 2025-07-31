import { IProduct } from "@/types/types";
import { ICardProps } from "./types";

const ProductCard: React.FC<ICardProps> = ({name, price,image}) => {
  return (
    <div>
        <h1>{name}</h1>
        <img src={image} alt="Imagen del producto:" />
        <p>Price: ${price}</p>
    </div>
  )
}
export default ProductCard;
