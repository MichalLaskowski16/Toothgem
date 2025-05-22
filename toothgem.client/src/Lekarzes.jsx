import { useRef, useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space, Table, Divider } from 'antd';
import Highlighter from 'react-highlight-words';
import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import { fetchLekarzes, fetchSpecjalizacjaById } from './utils/apiHelpers';
import { getEntityById } from './utils/entityCache';




function Lekarzes(){
  
  const [ lekarzes, setLekarzes ] = useState();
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
  
  const fetchAndEnrichLekarzes = async () => {
      try {
        const baseLekarzes = await fetchLekarzes();
        console.log(baseLekarzes);
  
        const enrichedLekarzes = await Promise.all(baseLekarzes.map(async lekarzes => {
            
            const lekarz = await getEntityById('pracownik', lekarzes.pracownikId, fetchLekarzes);
            const specjalizacje = lekarzes.specjalizacje?.map(s => s.nazwa).join(', ') || '';
            console.log(specjalizacje);
            console.log(lekarzes);
            return {
                ...lekarzes,
                specjalizacja: specjalizacje,
                key: lekarzes.id,
            };
        }));
        
        setLekarzes(enrichedLekarzes);
      } catch (e) {
        console.error("Błąd podczas ładowania lekarzy:", e);
      }
    };
  

  useEffect(()=>{
    fetchAndEnrichLekarzes();
  }, []);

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
                <Link to={`/lekarz/${text}`}> <Button className="open-btn">{text}</Button> </Link>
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
      title: 'Telefon',
      dataIndex: 'telefon',
      key: 'telefon',
      ...getColumnSearchProps('telefon'),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      ...getColumnSearchProps('email'),
    },
    {
      title: 'Specjalizacja',
      dataIndex: 'specjalizacja',
      key: 'specjalizacja',
      ...getColumnSearchProps('specjalizacja'),
    }
  ];
  

  const contents = lekarzes === undefined
        ? <p><em>Loading....</em></p>
        : <Table columns={columns} dataSource={lekarzes} tableLayout="auto" size="large" />;
    return (
        <>
            <Divider className="divider1" />
            {contents}

            <Space direction="horizontal" align="end" style={{ margin: "1;" }}>
                <Link to={"/lekarze/nowy"}>
                    <Button className="add-button"><IoMdAdd style={{ color: "white" }} /></Button>
                </Link>
            </Space>

        </>
    );
}

export default Lekarzes;