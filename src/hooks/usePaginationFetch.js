import axios from "axios";
import { useCallback, useEffect, useState } from "react";



export default function usePaginationFetch(baseUrl, pageSize=10) {
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);


    const fetchData = useCallback(async() => {
        try {
            setLoading(true);
             const skip = page * pageSize;
             const searchUrl = search ? `${baseUrl}/search` : baseUrl;
             const res = await axios.get(searchUrl, { params:{
                skip,
                limit:pageSize,
                ...(search && {q: search})
                }
             });

             setData(res.data.products || []);
             setTotal(res.data.total || 0);
        } catch (error) {
            console.log("Eror fetching data:", error)
        } finally {
            setLoading(false)
        }
    }, [baseUrl, page, search, pageSize]);


    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        data,
        search,
        page,
        setSearch,
        loading,
        setPage,
        currentPage: page + 1,
        totalPages: Math.ceil(total/pageSize),
        nextPage: () => setPage((prev) => Math.min(prev + 1, Math.ceil(total / pageSize))),
        prevPage: () => setPage((prev) => Math.max(prev - 1, 0))
    }
}