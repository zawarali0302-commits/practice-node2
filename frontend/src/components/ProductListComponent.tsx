import type { ProductType } from "../types/ProductType"
import ProductComponent from "./ProductComponent"
interface ProductListComponentProps {
    productList: ProductType[];
}
const ProductListComponent = ({ productList }: ProductListComponentProps) => {
    return (
        <div>
            <ul>
                {productList.map((p) => (
                    <li key={p.id}>
                        <ProductComponent productItem={p} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ProductListComponent
