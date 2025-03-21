
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button } from 'antd';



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

    const recepty = contents["recepty"] === undefined
        ? new Array()
        : contents["recepty"]

    return (<>
        <Button danger='true' className="delete-button">
        delete
        </Button>
        <Space
            direction="horizontal"
            size="middle"
            style={{
                display: 'flex', alignItems:'start', columnGap:'20px'
            }}
            wrap>

        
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


           
            <List pagination={{pageSize:1}} header={<div style={{ textAlign: "center" }}>Wizyty</div>} style={{ backgroundColor: "white", width: "50vh", height:"50vh", margin: "10px 10px 10px 10px", boxShadow: "2px 2px 10px steelblue", borderRadius:"3px" }} itemLayout="horizontal" dataSource={wizyty} size="small" renderItem={(item, index) => (
                    <List.Item>
                        <List.Item.Meta
 
                            title={"#" + item.id +" "+ item.status}
                            description={item.data.replace("T", " ") }
                            
                        />
                    </List.Item>
            )} />
            <List header={<div style={{ textAlign: "center" }}>Recepty</div>} style={{ backgroundColor: "white", width: "50vh",height:"50vh", margin: "10px 10px 10px 10px", boxShadow: "2px 2px 10px MidnightBlue", borderRadius: "3px" }} itemLayout="horizontal" dataSource={recepty} size="small" renderItem={(item, index) => (
                <List.Item>
                    <List.Item.Meta

                        title={"#" + item.id + " " + item.data}
                        description={item.lek}

                    />
                </List.Item>
            )} />

            <Card>
                RTG
            </Card>
            <Card>
                Historia leczenia
            </Card>
            <Card>
                Zwolnienia
            </Card>



        </Space>
    </>
    );
}

export default Patients;