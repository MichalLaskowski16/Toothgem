import { useRef, useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider } from 'antd';
import Highlighter from 'react-highlight-words';
import { FloatButton } from 'antd';
import { LuUserRoundPlus } from "react-icons/lu";
import { Link } from "react-router-dom";


function Zabiegs() {
    const [zabiegs, setZabiegs] = useState();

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
        getZabiegs();
    }, []);

    async function getZabiegs() {
        const response = await fetch('https://localhost:7098/api/zabieg');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setZabiegs(data);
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
                    <Link to={"/zabiegi/" + text}> <Button className="open-btn">{text}</Button> </Link>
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
            title: 'Nazwa',
            dataIndex: 'nazwa',
            key: 'nazwa',
            ...getColumnSearchProps('nazwa'),
        },
        {
            title: 'Cena',
            dataIndex: 'cena',
            key: 'cena',
            ...getColumnSearchProps('cena'),
        },
        {
            title: 'Opis',
            dataIndex: 'opis',
            key: 'opis',
            ...getColumnSearchProps('opis'),
        },
    ];

    /*
    async function getZabiegsById(identity) {
        const response = await fetch('https://localhost:7098/api/zabieg/' + identity);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        }
        
    }
    
    const handleClick = (e) => getZabiegsById(e.target.textContent);
    */
    const contents = zabiegs === undefined
        ? <p><em>Loading....</em></p>
        : <Table columns={columns} dataSource={zabiegs} tableLayout="auto" size="large" />;
    return (
        <><Divider className="divider1" />
            {contents}

        </>
    );
}

export default Zabiegs;