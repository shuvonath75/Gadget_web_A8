import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router-dom';
import { MdOutlineShoppingCart } from "react-icons/md";
import {sendIdToDashboard } from "../../Javafiles/function"

const ProductDetails = () => {
    const { productId } = useParams();
    const id = parseInt(productId);
    const data = useLoaderData();

     const handleAddToCart = () => {
        sendIdToDashboard (productId ,price); // pass the ID to the function
        alert("Product ID " + productId + " sent!");
    };
    const product = data.find(
        item => item.product_id === productId
    );
    const { product_id, product_title, specification, rating, product_image, description, category, price, brand } = product;

    // console.log("FOUND PRODUCT:", product);
    return (
        <div className="">
            <div className="hero bg-[#9538E2] mt-6 min-h-screen">
                <div className="hero-content text-center">
                    <div className="-mt-96">
                        <h1 className="text-5xl  text-white font-bold">Product Details</h1>
                        <p className="py-6 text-white">
                            Explore the latest gadgets that will take your experience to the next level. From smart devices to  <br />the coolest accessories, we have it all!
                        </p>

                    </div>
                </div>
            </div>
            <div className='max-w-[920px] mx-auto -mt-96 bg-white border-gray-400 p-8 flex gap-10 justify-center  rounded-lg'>
                <div className="hero-content flex-col bg-gray-100 rounded-lg gap-9 lg:flex-row">
                    <div className='max-w-full'>
                        <img
                            src={product_image}
                            className="max-w-full mr-8 bg-gray-00 rounded-lg shadow-2xl" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">{product_title}</h1>
                        <p className="py-2 text-lg">Price: ${price}</p>
                        <p className="py-6  text-lg">{description}</p>
                        <h1 className='font-bold text-lg pb-2'>Specification</h1>
                        {
                            specification.map((data, index) => <p className='pb-5'>{index + 1}. {data}</p>)
                        }
                        <h1 className='font-bold text-lg pb-3'>rating : {rating}</h1>
                        <div className="rating mb-5">
                            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
                            <input
                                type="radio"
                                name="rating-2"
                                className="mask mask-star-2 bg-orange-400"
                                defaultChecked />
                            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
                            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
                            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
                        </div>
                        <br />
                        <button onClick={handleAddToCart} className="bg-[#9538E2] flex gap-2 items-center px-4 py-2 text-white rounded-full">Add To Card<MdOutlineShoppingCart></MdOutlineShoppingCart></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;