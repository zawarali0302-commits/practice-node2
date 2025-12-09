import type { ProductType } from "../types/ProductType";

interface ProductComponentProps{
    productItem: ProductType;
}
const ProductComponent = ({productItem}: ProductComponentProps) => {
    const {name, description, price} = productItem;
  return (
    <div>
      <h1>Name:{name}</h1>
      <h1>Description:{description}</h1>
      <h1>price:{price}</h1>
    </div>
  )
}

export default ProductComponent
