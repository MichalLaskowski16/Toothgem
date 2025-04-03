import { useRef, useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider } from 'antd';
import Highlighter from 'react-highlight-words';
import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";

function Wizyty() {
    const [appointments, setAppointments] = useState();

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
        getAppointments();
    }, []);

    async function getAppointments() {
        const response = await fetch('https://localhost:7098/api/wizyta');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setAppointments(data);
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
                    <Link to={"/wizyty/" + text}> <Button className="open-btn">{text}</Button> </Link>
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
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            ...getColumnSearchProps('status'),
        },
        {
            title: 'Data',
            dataIndex: 'data',
            key: 'data',
            ...getColumnSearchProps('data'),
        },
        {
            title: 'Lekarz',
            dataIndex: ['pracownik'],
            key: 'lekarz',
            render: (pracownik) => `${pracownik.imie} ${pracownik.nazwisko}`,
            
        },
        {
            title: 'Pacjent',
            dataIndex: ['pacjent'],
            key: 'pacjent',
            render: (pacjent) => `${pacjent.imie} ${pacjent.nazwisko}`,
        },
    ];

    const contents = appointments === undefined
        ? <p><em>Loading....</em></p>
        : <Table columns={columns} dataSource={appointments} tableLayout="auto" size="large" />;
    return (
        <>
            <Divider className="divider1" />
            {contents}

            <Space direction="horizontal" align="end" style={{ margin: "1;" }}>
                <Link to={"/wizyty/nowy"} style={{ margin: "0,0,0,0;" }}>
                    <Button className="add-button"><IoMdAdd style={{ color: "white" }} /></Button>
                </Link>
            </Space>
        </>
    );
}


export default Wizyty