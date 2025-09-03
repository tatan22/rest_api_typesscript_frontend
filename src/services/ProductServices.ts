import { safeParse } from "valibot";
import axios from "axios";
import { DraftProductSchema, ProductSchema, ProductsSchema } from "../types";

interface ProductData {
	[k: string]: FormDataEntryValue;
}
export async function addProducts(data: ProductData) {
	try {
		const result = safeParse(DraftProductSchema, {
			// implementación safeParse de valibot
			name: data.name,
			price: +data.price,
			// price: Number(data.price),
		});
		if (result.success) {
			const apiUri = import.meta.env.VITE_API_URL;
			const url = apiUri + "/api/products";

			await axios.post(url, {
				name: result.output.name,
				price: result.output.price,
			});
		} else {
			throw new Error("Datos no validos");
		}
	} catch (error) {
		console.log(error);
	}
}

export async function getProducts() {
	try {
		const url = `${import.meta.env.VITE_API_URL}/api/products`;
		const { data } = await axios(url);
		const result = safeParse(ProductsSchema, data.data);
		if (result.success) {
			return result.output;
		} else {
			throw new Error("Hubo un error...");
		}
	} catch (error) {
		console.log(error);
	}
}
