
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

    const contents = patient === undefined
        ? <p><em>Loading....</em></p>
        : patient;


    const wizyty = contents["wizyty"] === undefined
        ? new Array()
        : contents["wizyty"]

    return (
        <Space
            direction="horizontal"
            size="middle"
            style={{
                display: 'flex', alignItems:'start', columnGap:'20px'
            }}
        >

        
            <Card style={{ boxShadow:"2px 2px 10px darkorange", margin:"10px 10px 10px 10px" , height:"90vh"} }>
                &#128100; {contents["imie"]} {contents["nazwisko"]}
                <Divider/>
                &#128231; {contents["email"]}
                <Divider />&#128222; {contents["telefon"]}<Divider />
                &#127968; {contents["adres"] && contents["adres"]["ulica"] ? contents["adres"]["ulica"] : ''} {contents["adres"] && contents["adres"]["nrDomu"] ? contents["adres"]["nrDomu"] : ''}
                /{contents["adres"] && contents["adres"]["nrMieszkania"] ? contents["adres"]["nrMieszkania"] : ''}, {contents["adres"] && contents["adres"]["miejscowosc"] ? contents["adres"]["miejscowosc"] : ''}
                <Divider />
                &#128271;: {contents["pesel"]}
                
            </Card>


           
            <List header={<div style={{ textAlign: "center" }}>Wizyty</div>} style={{ backgroundColor: "white", width: "50vh", margin: "10px 10px 10px 10px", boxShadow: "2px 2px 10px aquamarine", borderRadius:"3px" }} itemLayout="horizontal" dataSource={wizyty} size="small" renderItem={(item, index) => (
                    <List.Item>
                        <List.Item.Meta
 
                            title={"#" + item.id +" "+ item.status}
                            description={item.data.replace("T", " ") }
                            
                        />
                    </List.Item>
                )} />
            

        </Space>
    );
}

export default Patients;