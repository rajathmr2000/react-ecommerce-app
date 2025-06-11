import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts,setPage } from '../../redux/slices/productsSlice';
import { setSortingWay } from '../../redux/slices/productsSlice';

export const SORTING_WAY = {
    ASC : "ASC",
    DEC : "DEC",
    POP : "POP"
}

const options = {
    ASC : "Low to High",
    DEC:  "High to Low",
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
        dispatch(setPage(1))
        dispatch(fetchProducts({isPagination : false}))
    };

    return (
        <div className="flex flex-col-reverse items-end  justify-between mb-4 h-16">
            <div className="text-sm text-gray-500">{status == "loading" ? "searching" : `Showing ${items?.products?.length || 0} Products`}</div>
            <select className="border px-3 py-1 text-sm rounded" value={options[sortBy]} onChange={handleChange}>
                <option value={options.ASC}>sort by: {options.ASC}</option>
                <option value={options.DEC}>sort by: {options.DEC}</option>
                <option value={options.POP}>sort by: {options.POP}</option>
            </select>
        </div>
    );
}
