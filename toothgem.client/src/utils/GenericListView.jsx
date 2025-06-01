/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import { Pagination, Input } from 'antd';
import GenericTable from '../utils/GenericTable.jsx';
const { Search } = Input;

function GenericListView({ endpoint, columns, redirect }) {
    const navigateTo = useNavigate();
    const [searchParams] = useSearchParams();
    var pageNumber = searchParams.get("pageNumber") || 1;
    var pageSize = searchParams.get("pageSize") || 10;
    var search = searchParams.get("search") || "";
    const [response, setResponse] = useState();
    const [pages, setPages] = useState();
    const [total, setTotal] = useState();

    useEffect(() => {
        fetchData(pageNumber, pageSize, search);
    }, [pageNumber, pageSize, search]);

    const onPageChange = page => {
        navigateTo(`/pacjent/lista?pageNumber=${page}&pageSize=${pageSize}&search=${search}`);
    };
    
    function onSearchChange(s) {
        navigateTo(`/pacjent/lista?&search=${s}`);
    };


    async function fetchData(pn, ps, s) {
        const response = await fetch(`${endpoint}?pageNumber=${pn}&pageSize=${ps}&search=${s}`);
        if (response.ok) {
            const data = await response.json();
            setResponse(data.results);
            setPages(data.meta.totalPages);
            setTotal(data.meta.totalRecords);
            console.log(pages)
        }
    }

    return (<>
        <Input.Search placeholder="input search loading default" onSearch={(value) => { onSearchChange(value) }} />
        <GenericTable data={response} columns={columns} redirect={redirect} />
        <Pagination pageSize={pageSize} total={total} onChange={onPageChange} current={pageNumber} />
    </>);

}

export default GenericListView;