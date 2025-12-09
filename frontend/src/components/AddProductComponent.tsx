import { useForm } from "react-hook-form"
import type { ProductType } from "../types/ProductType"
interface AddProductComponentProps{
  onClick: (newProduct: ProductType) => void;
}
const AddProductComponent = ({onClick}:AddProductComponentProps) => {
    const {register, handleSubmit} = useForm<ProductType>()


    
  return (
    <div>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit(onClick)}>
        <label htmlFor="name">Name</label>
        <input 
        type="text"
        placeholder="Enter Name"
        {...register("name", {required:true})} />
        <label htmlFor="description">Description</label>
        <input 
        type="text"
        placeholder="Description"
        {...register("description", {required:true})} />
        <label htmlFor="price">Price</label>
        <input 
        type="text"
        placeholder="e.g., 50"
        {...register("price", {required:true})} />
        <button type="submit">ADD PRODUCT</button>
      </form>
    </div>
  )
}

export default AddProductComponent
