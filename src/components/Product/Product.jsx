import { Link } from "react-router-dom";

const Product = ({ product }) => {
    const { product_id, product_title, product_image, category, price, brand } = product;
    return (
        <Link to={`/products/${product_id}`}>
            <div className="card card-compact p-6  shadow-xl h-[400px] flex flex-col">

                <figure className=" h-[200px] rounded-lg flex items-center justify-center">
                    <img
                        className="rounded-lg h-full object-contain"
                        src={product_image}
                        alt={product_title}
                    />
                </figure>

                <div className="mx-7 my-5 flex flex-col flex-1">
                    <h2 className="text-xl font-bold">
                        {product_title}
                    </h2>

                    <p className="mt-3">
                        Price: ${price}
                    </p>

                    <div className=" mt-3">
                        <button className="border border-purple-700 rounded-full text-purple-700 px-4 py-1">
                            View Details
                        </button>
                    </div>
                </div>

            </div>
        </Link>

    );
};

export default Product;