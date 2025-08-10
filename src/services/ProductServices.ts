import { number, parse, pipe, safeParse, string, transform} from "valibot"
import { DraftProductSchema, ProductSchema, ProductsSchema, type Product } from "../types"
import axios from "axios"
import { toBoolean } from "../utils"

//asignacion de tipo
type ProductData = {
    [k: string]: FormDataEntryValue
}

export async function addProducts(data : ProductData){
    try {
        //validar antes de enviar a la api
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        })
        //envio al backend
        if (result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products`
            //peticion post con axios
            await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            })
            
        } else {
            throw new Error("Datos no validos");
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const {data} = await axios(url)
        const result = safeParse(ProductsSchema, data.data)
        if (result.success) {
            return result.output
        } else {
            throw new Error("Hubo un error...");
            
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProductById(id:Product["id"]) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const {data} = await axios(url)
        const result = safeParse(ProductSchema, data.data)
        if (result.success) {
            return result.output
        } else {
            throw new Error("Hubo un error...");
            
        }
    } catch (error) {
        console.log(error)
    }
}

export async function updateProduct(data: ProductData, id: Product["id"]) {
    try {
        const PriceSchema = pipe(
        string(),
        transform((s) => {
            const n = Number((s ?? "").toString().trim());
            if (Number.isNaN(n)) throw new Error("Precio inválido");
            return n;
        }),
        number()
        );
        const result = safeParse(ProductSchema, {
            id, 
            name: data.name,
            price: parse(PriceSchema, data.price),
            availability: toBoolean(data.availability.toString())
        })
        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            await axios.put(url, result.output)
        }
    } catch (error) {
        console.log(error)
    }
}

export async function deleteProduct(id:Product["id"]){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.delete(url)
    } catch (error) {
        console.log(error)
    }
}

export async function updateProductAvailability(id: Product["id"]) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    } catch (error) {
        console.log(error)
    }
}