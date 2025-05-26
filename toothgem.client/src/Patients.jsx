
import { useRef, useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider, Pagination } from 'antd';
import Highlighter from 'react-highlight-words';
import { FloatButton } from 'antd';
import { LuUserRoundPlus } from "react-icons/lu";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { IoPersonAddOutline } from "react-icons/io5";


function Patients() {
    const [searchParams] = useSearchParams();
    var pageNumber = searchParams.get("pageNumber") || 1;
    var pageSize = searchParams.get("pageSize") || 10;
    const [patients, setPatients] = useState();
    const navigateTo = useNavigate();
    const [pages, setPages] = useState();
    const [total, setTotal] = useState();
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef(null);
    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };
    const handleReset = (clearFilters) => {
        clearFilters();
        setSearchText('');
    };

    useEffect(() => {
        getPatients();
    }, [pageNumber, pageSize]);

    async function getPatients() {
        const response = await fetch(`https://localhost:7098/api/pacjent/lista?pageNumber=${pageNumber}&pageSize=${pageSize}`);
        if (response.ok) {
            const data = await response.json();
            //console.log(data);
            setPatients(data.results);
            setPages(data.meta.totalPages);
            setTotal(data.meta.totalRecords);
            console.log(pages)
        }
    }

    const onPageChange = page => {
        console.log(page);
        navigateTo(`/pacjent/lista?pageNumber=${page}&pageSize=${pageSize}`);
    };

    const getColumnSearchProps = (dataIndex) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div
                style={{
                    padding: 8,
                }}
                onKeyDown={(e) => e.stopPropagation()}
            >
                <Input
                    ref={searchInput}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{
                        marginBottom: 8,
                        display: 'block',
                    }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{
                            width: 90,
                        }}
                    >
                        Search
                    </Button>
                    <Button
                        onClick={() => clearFilters && handleReset(clearFilters)}
                        size="small"
                        style={{
                            width: 90,
                        }}
                    >
                        Reset
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            confirm({
                                closeDropdown: false,
                            });
                            setSearchText(selectedKeys[0]);
                            setSearchedColumn(dataIndex);
                        }}
                    >
                        Filter
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            close();
                        }}
                    >
                        close
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered) => (
            <SearchOutlined
                style={{
                    color: filtered ? '#1677ff' : undefined,
                }}
            />
        ),
        onFilter: (value, record) =>
            record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.select(), 100);
                }
            },
        },
        render: (text) =>
            searchedColumn === dataIndex ? (
                <Highlighter
                    highlightStyle={{
                        backgroundColor: '#ffc069',
                        padding: 0,
                    }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ''}
                />
            ) : (
                    dataIndex === "id" ?
                        <Link to={"/pacjenci/" + text}> <Button className="open-btn">{text}</Button> </Link>
                        : text
            ),
    });

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: '5%',
            ...getColumnSearchProps('id'),
            sorter: (a, b) => a.id.length - b.id.length,
            sortDirections: ['descend', 'ascend'],
        },
        {
            title: 'Imie',
            dataIndex: 'imie',
            key: 'imie',
            ...getColumnSearchProps('imie'),
        },
        {
            title: 'Nazwisko',
            dataIndex: 'nazwisko',
            key: 'nazwisko',
            ...getColumnSearchProps('nazwisko'),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            ...getColumnSearchProps('email'),
        },
        {
            title: 'Telefon',
            dataIndex: 'telefon',
            ...getColumnSearchProps('telefon'),
        },
        {
            title: 'Pesel',
            dataIndex: 'pesel',
            key: 'pesel',
            ...getColumnSearchProps('pesel'),
        },
        {
            title: 'Ulica',
            dataIndex: ['adres', 'ulica'],
            key: 'ulica',
            render: (adres) => adres.ulica, 
            ...getColumnSearchProps('ulica.adres'),
        },
        {
            title: 'Numer domu',
            dataIndex: ['adres', 'nrDomu'],
            key: 'nrDomu',
            render: (adres) => adres.nrDomu,
            ...getColumnSearchProps('ulica.nrDomu'),
        },
        {
            title: 'Numer mieszkania',
            dataIndex: ['adres', 'nrMieszkania'],
            key: 'nrMieszkania',
            render: (adres) => adres.nrMieszkania,
            ...getColumnSearchProps('ulica.nrMieszkania'),
        },
        {
            title: "Miejscowosc",
            dataIndex: ['adres', 'miejscowosc'],
            key: 'miejscowosc',
            render: (adres) => adres.miejscowosc,
            ...getColumnSearchProps('ulica.miejscowosc'),
        },
    ];

    /*
    async function getPatientsById(identity) {
        const response = await fetch('https://localhost:7098/api/pacjent/' + identity);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        }
        
    }
    
    const handleClick = (e) => getPatientsById(e.target.textContent);
    */
    const contents = patients === undefined
        ? <p><em>Loading....</em></p>
        : <Table columns={columns} dataSource={patients} tableLayout="auto" size="large" pagination={{ pageSize: pageSize, total: total, onChange: onPageChange, current: pageNumber }} />;
    return (
        <>
        
            <Divider className="divider1" />
            {contents} 
            
            <Space direction="horizontal" align="end" style={{ margin: "1;" }}>
                <Link to={"/pacjenci/nowy"} style={{ margin: "0,0,0,0;" }}>
                    <Button  className="add-button"><IoPersonAddOutline style={{color: "white"}} /></Button>
                </Link>
            </Space>
            
        </>
    );
}

export default Patients;