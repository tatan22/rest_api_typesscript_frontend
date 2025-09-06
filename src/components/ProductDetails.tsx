/* eslint-disable react-refresh/only-export-components */
import {
	Form,
	useNavigate,
	type ActionFunctionArgs,
	redirect,
	useFetcher,
} from "react-router-dom";
import type { Product } from "../types/index";
import { formatCurrency } from "../utils";
import { deleteProduct } from "../services/ProductServices";

type Props = {
	product: Product;
};
//! Se me recomienda separa la acción en otro archivo
export async function action({ params }: ActionFunctionArgs) {
	const id = params.id ? Number(params.id) : null;

	if (id) {
		await deleteProduct(id);
		return redirect("/");
	} else {
		throw new Error("ID de producto inválido");
	}
}

export default function ProductDetails({ product }: Props) {
	const fetcher = useFetcher();
	const navigate = useNavigate();
	const isAvailable = product.availability;
	return (
		<tr className="border-b ">
			{/* <td className="p-3 text-lg text-gray-800">{product.id}</td> */}
			<td className="p-3 text-lg text-gray-800">{product.name}</td>
			<td className="p-3 text-lg text-gray-800">
				{formatCurrency(product.price)}
			</td>
			<td className="p-3 text-lg text-gray-800">
				<fetcher.Form method="POST">
					<button
						type="submit"
						//? Como solo necesitamos el id del producto a editar
						name="id"
						value={product.id}
						className={`${
							isAvailable ? "text-black" : "text-red-600"
						} font-bold uppercase rounded-lg w-full text-xs py-2 items-center border-black-100 shadow-md hover:cursor-pointer hover:bg-gray-200`}
					>
						{isAvailable ? "Disponible" : "No disponible"}
					</button>
				</fetcher.Form>
			</td>
			<td className="p-3 text-lg text-gray-800">
				<div className="flex gap-2 item-center content-between">
					<button
						onClick={() =>
							/**
							 * Use navigate para redirigir a la página de edición
							 * @param {string} `/productos/${product.id}/editar` - La ruta de la página de edición
							 * @param state - Los datos que deseas pasar a la página de edición
							 */
							navigate(`/productos/${product.id}/editar`)
						}
						className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center shadow-md hover:cursor-pointer hover:bg-indigo-700"
					>
						Editar
					</button>
					<Form
						className="w-full"
						method="POST"
						onSubmit={(e) => {
							if (!confirm(`¿Deseas eliminar el producto: ${product.name}?`)) {
								e.preventDefault();
							}
						}}
						action={`/productos/${product.id}/eliminar`}
					>
						<input
							type="submit"
							value="Eliminar"
							className="bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center shadow-md hover:cursor-pointer hover:bg-red-700"
						/>
					</Form>
				</div>
			</td>
		</tr>
	);
}
