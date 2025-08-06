import { IProduct } from "@/types";
const APIURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005";

export async function getProductsDB() : Promise<IProduct[]> {
    try {
        const response = await fetch(`${APIURL}/products` , {
            next: { revalidate: 360 },
        })
        const products: IProduct[] = await response.json();
        return products;
    } catch (error: any) {
        throw new Error(error)
    }
}

export async function getProductByID(id: string): Promise<IProduct> {
    try {
        const response = await getProductsDB();
        const productFiltered = response.find((product) => product.id.toString() === id)
        if(!productFiltered) throw new Error("Product not found")
            return productFiltered;
    } catch (error: any) {
        throw new Error(error)
    }
}