import { useEffect, useState } from "react"
import type { ProductType } from "../types/ProductType"
import AddProductComponent from "./AddProductComponent"
import ProductListComponent from "./ProductListComponent"




const ContainerComponent = () => {
    const [products, setProduct] = useState<ProductType[]>([])


    const fetchData = async () => {
        const response = await fetch("http://localhost:3000/products");
        const data = await response.json();
        setProduct(data)
    }

    useEffect(() => {
        fetchData()
    }, [])

    const addProduct = (newProduct: ProductType) => {
        setProduct((prev) => [...prev, newProduct])
    }
    return (
        <div>
            <AddProductComponent onClick = {addProduct} />
            <hr />

            <ProductListComponent productList={products} />
        </div>
    )
}

export default ContainerComponent
