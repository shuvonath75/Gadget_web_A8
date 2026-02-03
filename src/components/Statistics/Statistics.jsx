// import Product from "../Product/Product";
// import { useEffect, useState } from "react";


// const Statistics = ({Statistics}) => {
//      const [allProducts, setAllProducts] = useState([]);
//     const [products, setProducts] = useState([]);
//      useEffect(() => {
//             fetch('./products.json')
//                 .then(res => res.json())
//                 .then(data => {
//                     setAllProducts(data); // store original data
//                     setProducts(data);    // show all initially
//                 });
//         }, []);
//         console.log(allProducts);
//     return (
//        <div className="max-w-5xl mx-auto p-6">
//                    <div className="flex  justify-between">
//                        <h1 className="text-3xl font-bold mb-6 justify-start">Staistics </h1> 
//                    </div>
//         </div>
//     );
// };

// export default Statistics;

import { useEffect, useState } from "react";
import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Statistics = () => {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then(res => res.json())
      .then(data => {
        setAllProducts(data);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Statistics</h1>

      {/* GRAPH */}
      <div className="bg-base-100 shadow-lg rounded-xl p-6">
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={allProducts}>
            <CartesianGrid strokeDasharray="3 3" />
            
            {/* X-axis → Product Title */}
            <XAxis dataKey="title" />

            {/* Y-axis → Price */}
            <YAxis />

            <Tooltip />

            {/* Area (light background like picture) */}
            <Area
              type="monotone"
              dataKey="price"
              fill="#ddd6fe"
              stroke="#a78bfa"
            />

            {/* Bar (solid purple bars) */}
            <Bar
              dataKey="price"
              barSize={30}
              fill="#7c3aed"
              radius={[6, 6, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statistics;
