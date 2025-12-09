import { ProductType } from "../types/ProductType"
import express from 'express'
import cors from 'cors'
console.log("object")

const products: ProductType[] = [
    {
        id: 1,
        name: "Sunsilk",
        description: "Shampoo",
        price: 150,
    },
    {
        id: 2,
        name: "Dove",
        description: "Shampoo",
        price: 300,
    },
    {
        id: 3,
        name: "Sunsilk",
        description: "Shampoo",
        price: 150,
    },
]


const app = express();
const PORT = 3000;
app.use(cors());

app.get('/products', (req, res) => {
    res.send(products)
})

app.listen(PORT)