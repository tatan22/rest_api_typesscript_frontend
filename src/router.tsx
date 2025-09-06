import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import {
	Products,
	loader as productsLoader,
	action as updateAvailabilityAction,
} from "./views/Products";
import { NewProducts, action as newProductAction } from "./views/NewProducts";
import { action as deleteProductAction } from "./components/ProductDetails";
import {
	EditProduct,
	loader as editProductLoader,
	action as editProductAction,
} from "./views/EditProduct";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				index: true,
				element: <Products />,
				loader: productsLoader,
				action: updateAvailabilityAction,
				hydrateFallbackElement: <p>Cargando...</p>,
			},
			{
				path: "productos/nuevos",
				element: <NewProducts />,
				action: newProductAction,
			},
			{
				path: "productos/:id/editar", // ROA Pattern - Resource-oriented design (Diseño orientado a recursos)
				element: <EditProduct />,
				loader: editProductLoader,
				action: editProductAction,
				hydrateFallbackElement: <p>Cargando...</p>,
			},
			{
				path: "productos/:id/eliminar",
				action: deleteProductAction,
			},
		],
	},
]);
