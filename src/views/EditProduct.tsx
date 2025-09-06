/* eslint-disable react-refresh/only-export-components */
import {
	Link,
	Form,
	useActionData,
	redirect,
	useLoaderData,
	type ActionFunctionArgs,
	type LoaderFunctionArgs,
} from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";

import { getProductById, updateProduct } from "../services/ProductServices";
import type { Product } from "../types";
import ProductForm from "../components/ProductForm";

export async function loader({ params }: LoaderFunctionArgs) {
	if (params.id) {
		const product = await getProductById(+params.id);
		if (!product) {
			// throw new Response("", { status: 404, statusText: "El producto no existeNo encontrado" });
			return redirect("/");
		}
		return product;
	}
}

export async function action({ request, params }: ActionFunctionArgs) {
	const data = Object.fromEntries(await request.formData());
	let error = "";
	if (Object.values(data).includes("")) {
		error = "Todos los campos son obligatorios";
	}
	if (error.length) {
		return error;
	}
	console.log(data);

	if (params.id !== undefined) {
		await updateProduct(+params.id, data);
		return redirect("/");
	}
}

const availabilityOptions = [
	{ name: "Disponible", value: true },
	{ name: "No Disponible", value: false },
];

export const EditProduct = () => {
	const product = useLoaderData() as Product;
	const error = useActionData();
	return (
		<>
			<div className="flex justify-between">
				<h2 className="text-4xl font-black text-slate-500">
					Registrar Producto
				</h2>
				<Link
					to="/"
					className="flex items-center rounded-md bg-indigo-600 px-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
				>
					Volver a Productos
				</Link>
			</div>
			{error && <ErrorMessage>{error.toString()}</ErrorMessage>}

			<Form className="mt-10" method="post">
				<ProductForm product={product} />
				{/* availability */}
				<div className="mb-4">
					<label className="text-gray-800" htmlFor="availability">
						Disponibilidad:
					</label>
					<select
						id="availability"
						className="mt-2 block w-full p-3 bg-gray-50"
						name="availability"
						defaultValue={product?.availability.toString()}
					>
						{availabilityOptions.map((option) => (
							<option key={option.name} value={option.value.toString()}>
								{option.name}
							</option>
						))}
					</select>
				</div>
				{/*actions */}
				<input
					type="submit"
					className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
					value="Guardar Cambios"
				/>
			</Form>
		</>
	);
};
