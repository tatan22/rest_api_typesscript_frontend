import { Link, Form, useActionData, redirect } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import type { ActionFunctionArgs } from "react-router-dom"; // para tipar la action
import { addProducts } from "../services/ProductServices"; // llamada a la api
import ProductForm from "../components/ProductForm";

// export const action: ActionFunction = async ({ request }) =>{
// eslint-disable-next-line react-refresh/only-export-components
export async function action({ request }: ActionFunctionArgs) {
	//Obtención de los datos
	const data = Object.fromEntries(await request.formData());
	// validación de los datos
	let error = "";
	if (Object.values(data).includes("")) { 
		error = "Todos los campos son obligatorios";
	}
	if (error.length) {
		return error;
	}
	// envío de los datos a la api
	await addProducts(data);

	return redirect("/");
}
export const NewProducts = () => {
	const error = useActionData();
	console.log(error);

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
				<ProductForm/>
				<input
					type="submit"
					className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
					value="Registrar Producto"
				/>
			</Form>
		</>
	);
};
