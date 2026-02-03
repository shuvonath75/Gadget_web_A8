import { useEffect, useState } from "react";
import Product from "../Product/Product";
import Statistics from "../Statistics/Statistics";

const Products = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('./products.json')
            .then(res => res.json())
            .then(data => {
                setAllProducts(data); // store original data
                setProducts(data);    // show all initially
            });
    }, []);

    console.log(allProducts);

    const filterProducts = (category) => {
        if (category === "All") {
            setProducts(allProducts);
        } else {
            const filtered = allProducts.filter(
                product => product.category === category
            );
            setProducts(filtered);
        }
    };


    return (
        <div className="gap-9">
            <h2 className='text-4xl font-bold text-center my-8 text-[#9538E2]'>Products</h2>
            <div className="max-w-[1280px] mx-auto flex rounded-lg gap-6">
                <div className="w-1/4 flex flex-col bg-gray-50 p-14 mb-4 gap-6">
                    <button
                        onClick={() => filterProducts("All")}
                        className="text-lg hover:bg-[#9538E2] hover:text-white bg-gray-200 py-2 rounded-full">
                        All Products
                    </button>

                    <button
                        onClick={() => filterProducts("Laptops")}
                        className="text-lg bg-gray-200 py-2 hover:bg-[#9538E2] hover:text-white rounded-full">
                        Laptops
                    </button>

                    <button
                        onClick={() => filterProducts("Smartphones")}
                        className="text-lg bg-gray-200 py-2 hover:bg-[#9538E2] hover:text-white rounded-full">
                        Phones
                    </button>

                    <button
                        onClick={() => filterProducts("Accessories")}
                        className="text-lg bg-gray-200 py-2 hover:bg-[#9538E2] hover:text-white rounded-full">
                        Accessories
                    </button>

                    <button
                        onClick={() => filterProducts("Smart Watches")}
                        className="text-lg bg-gray-200 py-2 hover:bg-[#9538E2] hover:text-white rounded-full">
                        Smart Watches
                    </button>

                </div>
                <div className='grid w-3/4 bg-gray-50 rounded-lg grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 p-10'>
                    {
                        products.map(product => (
                            <Product key={product.product_id} product={product} />
                        ))

                    }
                </div>
            </div>

        </div>
    );
};

export default Products;