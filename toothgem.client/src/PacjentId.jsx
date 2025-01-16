
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List } from 'antd';



// eslint-disable-next-line react/prop-types
function Patients() {
    const [patient, setPatient] = useState();
    const { id } = useParams(); 

    useEffect(() => {
        getPatient();
    }, []);

    async function getPatient() {
        var url = `https://localhost:7098/api/pacjent/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setPatient(data);
        }
    }
    const data = [
        {
            title: 'Ant Design Title 1',
        },
        {
            title: 'Ant Design Title 2',
        },
        {
            title: 'Ant Design Title 3',
        },
        {
            title: 'Ant Design Title 4',
        },
    ];

    const contents = patient === undefined
        ? <p><em>Loading....</em></p>
        : patient;


    return (
        <Space
            direction="horizontal"
            size="middle"
            style={{
                display: 'flex', alighItems:'start', columnGap:'20px'
            }}
        >

        
            <Card style={{ padding: "5px", boxShadow:"5px 5px 5px grey", margin:"10px 10px 10px 10px" } }>
                &#128100; {contents["imie"]} {contents["nazwisko"]}
                <Divider/>
                &#128231; {contents["email"]}
                <Divider />&#128222; {contents["telefon"]}<Divider />
                &#127968; {contents["adres"] && contents["adres"]["ulica"] ? contents["adres"]["ulica"] : ''} {contents["adres"] && contents["adres"]["nrDomu"] ? contents["adres"]["nrDomu"] : ''}
                /{contents["adres"] && contents["adres"]["nrMieszkania"] ? contents["adres"]["nrMieszkania"] : ''}, {contents["adres"] && contents["adres"]["miejscowosc"] ? contents["adres"]["miejscowosc"] : ''}
                <Divider />
                &#128271;: {contents["pesel"]}
                
            </Card>

            <List itemLayout="horizontal" dataSource={data} renderItem={(item, index) => (
                <List.Item>
                    <List.Item.Meta
                        title={<a href="https://ant.design">{item.title}</a>}
                        description="Ant Design, a design language for background applications, is refined by Ant UED Team"
                    />
                </List.Item>
            )} pagination="true" />

        </Space>
    );
}

export default Patients;