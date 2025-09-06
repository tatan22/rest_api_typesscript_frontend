/* eslint-disable @typescript-eslint/no-explicit-any */
import {
	number,
	parse,
	pipe,
	safeParse,
	string,
	transform,
	boolean,
} from "valibot";
import axios from "axios";
import {
	DraftProductSchema,
	ProductsSchema,
	type Product,
	ProductSchema,
} from "../types";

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
		// Convertimos los tipos antes de Valibot
		const parsedData = data.data.map((p: any) => ({
			...p,
			id: Number(p.id),
			price: Number(p.price),
			availability: Boolean(p.availability),
		}));

		const result = safeParse(ProductsSchema, parsedData);

		if (result.success) {
			return result.output;
		} else {
			throw new Error("Hubo un error...");
		}
	} catch (error) {
		console.log(error);
	}
}

export async function getProductById(id: Product["id"]) {
	try {
		const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
		const { data } = await axios(url);
		// Convertimos los tipos antes de Valibot
		const parsedData = {
			id: Number(data.data.id),
			name: data.data.name,
			price: Number(data.data.price),
			availability: Boolean(data.data.availability),
		};
		const result = safeParse(ProductSchema, parsedData);
		if (result.success) {
			return result.output;
		} else {
			throw new Error("Hubo un error...");
		}
	} catch (error) {
		console.log(error);
		throw error;
	}
}

export async function updateProduct(id: Product["id"], data: ProductData) {
	try {
		const NumberSchema = pipe(string(), transform(Number), number());
		const AvailabilitySchema = pipe(
			string(),
			transform<string, boolean>((val) => (val === "true" ? true : false)),
			boolean()
		);

		const result = safeParse(ProductSchema, {
			id,
			name: data.name,
			price: parse(NumberSchema, data.price),
			availability: parse(AvailabilitySchema, data.availability),
		});

		if (result.success) {
			const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
			await axios.put(url, result.output);
		}
	} catch (error) {
		console.log(error);
	}
}

export async function deleteProduct(id: Product["id"]) {
	// via lookup
	try {
		const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
		await axios.delete(url);
	} catch (error) {
		throw new Error("ID de producto inválido: " + error);
	}
}

export async function updateAvailability(id: Product["id"]) {
	try {
		const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
		await axios.patch(url);
	} catch (error) {
		console.log(error);
	}
}
