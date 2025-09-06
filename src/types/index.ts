/**
 * Valibot
 * @param type InferOutput
 * remplazo al Output
 */
import {
	object,
	string,
	number,
	boolean,
	array,
	type InferOutput,
} from "valibot";
//? Output toma el schema y lo convierte en un type

export const DraftProductSchema = object({
	// es cuando no tiene id
	name: string(),
	price: number(),
});

export const ProductSchema = object({
	id: number(),
	name: string(),
	price: number(),
	availability: boolean(),
});

export const ProductsSchema = array(ProductSchema);
export type Product = InferOutput<typeof ProductSchema>; // Product.id, Product.name ...
