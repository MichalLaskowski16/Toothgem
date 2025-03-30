import { useRef, useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider } from 'antd';
import Highlighter from 'react-highlight-words';
import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";

function Faktury() {
    const [invoices, setInvoices] = useState();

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
        getInvoices();
    }, []);

    async function getInvoices() {
        const response = await fetch('https://localhost:7098/api/faktura');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setInvoices(data);
        }
    }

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
                    <Link to={"/faktury/" + text}> <Button className="open-btn">{text}</Button> </Link>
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
            sorter: (a, b) => a.id - b.id,
            sortDirections: ['descend', 'ascend'],
        },
        {
            title: 'Sygnatura',
            dataIndex: 'sygnatura',
            key: 'sygnatura',
            ...getColumnSearchProps('sygnatura'),
        },
        {
            title: 'NIP',
            dataIndex: 'nip',
            key: 'nip',
            ...getColumnSearchProps('nip'),
        },
        {
            title: 'Data',
            dataIndex: 'data',
            key: 'data',
            ...getColumnSearchProps('data'),
        },
        {
            title: 'Kwota',
            dataIndex: 'kwota',
            key: 'kwota',
            ...getColumnSearchProps('kwota'),
        },
        {
            title: 'Vat',
            dataIndex: 'vat',
            key: 'vat',
            ...getColumnSearchProps('vat'),
        },
        {
            title: 'Imie',
            dataIndex: ['wizyta', 'pacjent', 'imie'],
            key: 'imie',
        },
        {
            title: 'Nazwisko',
            dataIndex: ['wizyta', 'pacjent', 'nazwisko'],
            key: 'nazwisko',
        },
        {
            title: 'Pesel',
            dataIndex: ['wizyta', 'pacjent', 'pesel'],
            key: 'pesel',
        },
    ];

    const contents = invoices === undefined
        ? <p><em>Loading....</em></p>
        : <Table columns={columns} dataSource={invoices} tableLayout="auto" size="large" />;
    return (
        <>
            <Divider className="divider1" />
            {contents}

            <Space direction="horizontal" align="end" style={{ margin: "1;" }}>
                <Link to={"/faktury/nowy"} style={{ margin: "0,0,0,0;" }}>
                    <Button className="add-button"><IoMdAdd style={{ color: "white" }} /></Button>
                </Link>
            </Space>
        </>
    );
}


export default Faktury