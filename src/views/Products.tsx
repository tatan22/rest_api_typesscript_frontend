/* eslint-disable react-refresh/only-export-components */
import { Link } from "react-router-dom";
import { getProducts } from "../services/ProductServices";

export async function loader() {
	const products = await getProducts();
	console.log(products);
	
	return {};
}

export const Products = () => {
	return (
		<>
			<div className="flex justify-between">
				<h2 className="text-4xl font-black text-slate-500">Productos</h2>
				<Link
					to="productos/nuevos"
					className="flex items-center rounded-md bg-indigo-600 px-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
				>
					Agregar Producto
				</Link>
			</div>
		</>
	);
};
