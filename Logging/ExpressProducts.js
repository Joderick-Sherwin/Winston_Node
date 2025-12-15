import express from "express"
import logr from "./WinstonLogger.js"

const app = express()
app.use(express.json())

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Tablet", price: 300 }
]

app.use((req, res, next)=>{
    logr.info(`User has requested for ${req.method} for ${req.url}`)
    next()
})

app.get("/product", (req, res) => {
    try {
        res.json(products)
    } catch (error) {
        logr.error(`Error fetching products: ${error.message}`)
        res.status(500).send("Internal Server Error")
    }
})

app.get("/product/:id", (req, res) => {
    try {
        const id = Number(req.params.id)
        const product = products.find(p => p.id === id)
        if(!product){
            logr.warn(`Product with id ${id} not found`)
            return  res.status(404).send("Product Not Found")
        }
        res.json(product)
    } catch (error) {
        logr.error(`Error fetching product by id: ${error.message}`)
        res.status(500).send("Internal Server Error")
    }
})

app.post("/product/add", (req, res) => {
    try {
        const {id, name, price} = req.body
        if(!Number.isInteger(id)){
            logr.warn(`Invalid product id: ${id}`)
            return res.status(400).send("Invalid Product ID")
        }

        if(typeof price !== "number" || Number.isNaN(price)){
            logr.warn(`Invalid product price: ${price}`)
            return res.status(400).send("Invalid Product Price")
        }

        if(price<=0){
            logr.warn(`Product price must be greater than zero: ${price}`)
            return res.status(400).send("Product Price must be greater than zero")
        }

        if(products.find(p => p.id === id)){
            logr.warn(`Product with id ${id} already exists`)
            return res.status(400).send("Product with given ID already exists")
        }

        const newProduct = {id, name, price}
        products.push(newProduct)
        logr.info(`Product added successfully: ${JSON.stringify(newProduct)}`)
        res.status(201).json(newProduct)
    } catch (error) {
        logr.error(`Error adding new product: ${error.message}`)
        res.status(500).send("Internal Server Error")
    }
})

app.listen(8080, () => {
    console.log("Product service running on port 8080")
})