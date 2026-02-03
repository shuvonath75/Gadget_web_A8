// 
import { useLoaderData } from "react-router-dom";
import { cartIds } from "../../Javafiles/function";
import { useEffect, useState } from "react";
import { RiDeleteBackLine } from "react-icons/ri";
import { FaArrowDownShortWide } from "react-icons/fa6";

const Dashboard = () => {
    const products = useLoaderData(); // all product data
    const [addToCart, setAddToCart] = useState([]); // make sure variable name matches
    const [purchaseDone, setPurchaseDone] = useState(false);

    // 2️⃣ purchase handler
    const handlePurchase = () => {
        setAddToCart([]);        // delete all items
        setTotalPrice(0);       // reset total
        setPurchaseDone(true);  // show message
    };
    const handleDelete = (id) => {
        const remaining = addToCart.filter(item => item.product_id !== id);
        setAddToCart(remaining);

        // update total price after delete
        const total = remaining.reduce(
            (sum, item) => sum + Number(item.price),
            0
        );
        setTotalPrice(total);
    };
    const [totalPrice, setTotalPrice] = useState(0);
    useEffect(() => {
        // Filter all products to include only those with IDs in cartIds
        const filteredProducts = products.filter(product =>
            cartIds.includes(product.product_id)
        );

        setAddToCart(filteredProducts);
        const total = filteredProducts.reduce(
            (sum, item) => sum + Number(item.price),
            0
        );
        setTotalPrice(total);
    }, [products]);

    const handleSortByPrice = () => {
        const sorted = [...addToCart].sort(
            (a, b) => parseFloat(a.price) - parseFloat(b.price)
        );
        setAddToCart(sorted);
    };

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex  justify-between">
                <h1 className="text-3xl font-bold mb-6 justify-start">Dashboard / Cart</h1>
                <div className="flex gap-3 justify-end items-center">
                    <h2 className="font-bold">Total Cost : ${totalPrice}</h2>
                    <button onClick={handleSortByPrice} class="border-2 flex  gap-2 items-center border-[#9538E2] px-3 py-1 rounded-full text-sm text-[#9538E2]">Short by price <FaArrowDownShortWide></FaArrowDownShortWide></button>
                    <button onClick={handlePurchase} className="bg-gradient-to-r from-purple-500 to-pink-500
         hover:from-purple-600 hover:to-pink-600
         transition duration-500 shadow-md rounded-full px-3 text-white py-1">Purchase</button>
                </div>
            </div>

            {/* ✅ SUCCESS MESSAGE HERE */}
        {purchaseDone && (
            <p className="text-green-600 font-semibold my-4">
                ✅ Purchase completed successfully!
            </p>
        )}

            {addToCart.length === 0 ? (
                <p>No products added to cart.</p>
            ) : (
                <div className="gap-6">
                    {addToCart.map(product => (
                        <div className="bg-gray-100 flex mb-3 rounded-lg">
                            <div className="py-4 pt-7 px-8">
                                <img
                                    src={product.product_image}
                                    alt={product.product_title}
                                    className="w-48 h-48 object-cover rounded-lg mb-4"
                                />
                            </div>
                            <div className="py-4 pt-7 max-w-[630px]">
                                <h2 className="text-2xl mb-2 font-bold">{product.product_title}</h2>
                                <p className="pr-2 mb-7">{product.description}</p>
                                <p className="text-lg mb-5 font-semibold">Price:${product.price}</p>
                                <div className="flex justify-end">
                                    <button onClick={() => handleDelete(product.product_id)} className="text-red-700 text-4xl "><RiDeleteBackLine></RiDeleteBackLine></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
