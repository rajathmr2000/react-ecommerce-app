import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../redux/slices/productsSlice';
import { setSortingWay } from '../../redux/slices/productsSlice';

export const SORTING_WAY = {
    ASC : "ASC",
    DEC : "DEC",
    POP : "POP"
}

const options = {
    ASC : "Price: Low to High",
    DEC: "Price: High to Low",
    POP : "Popular"
}

export default function SortDropdown() {
     const dispatch = useDispatch();
    const { items, status, sortingWay } = useSelector((state) => state.products);
    const [sortBy, setSortBy] = useState( sortingWay || SORTING_WAY.ASC );

    const handleChange = (e) => {
        let opt = Object.keys(options).find((key) => options[key] === e.target.value)
        console.log(opt)
        setSortBy(opt);
        dispatch(setSortingWay(opt))
        dispatch(fetchProducts({isPagination : false}))
    };

    return (
        <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-500">{status == "loading" ? "searching" : `Showing ${items?.products?.length || 0} Products`}</div>
            <select className="border px-3 py-1 text-sm rounded" value={options[sortBy]} onChange={handleChange}>
                <option value={options.ASC}>{options.ASC}</option>
                <option value={options.DEC}>{options.DEC}</option>
                <option value={options.POP}>{options.POP}</option>
            </select>
        </div>
    );
}
