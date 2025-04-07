
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button } from 'antd';
import DeletePopup from './DeletePopup.jsx'
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
// eslint-disable-next-line react/prop-types
function Patients() {
    const navigateTo = useNavigate();
    const [patient, setPatient] = useState();
    
    const [popup, setPopup] = useState({
        show: false,
        id: null,
    });
    const { id } = useParams(); 

    useEffect(() => {
        getPatient();
    }, []);


    const handleDelete = (id) => {
        setPopup({
            show: true,
            id,
        });
    };

    const handleDeleteFalse = () => {
        setPopup({
            show: false,
            id: null,
        });
    };

    const handleDeleteTrue = () => {
        if (popup.show && popup.id) {
            setPopup({
                show: false,
                id: null,
            });
            deletePatient()
        }
    };

    async function deletePatient() {
        var url = `https://localhost:7098/api/pacjent/${id}`;
        const response = await fetch(url,
            {
                method: 'DELETE',
                headers: { "Content-Type": "application/json; charset=utf-8", 'Accept': 'application/json' },
            });
        if (response.ok) {
            console.log("Pacjent zostal usuniety.");
            navigateTo("/pacjenci/");
        }
    }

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
        <Button danger='true' className="delete-button" onClick={() => handleDelete(id)}>
        Delete
        </Button>
        <Link to={`/pacjenci/${contents['id']}/edycja`} style={{ margin: "0,0,0,0;" }}>
            <Button type="primary" className="edit-button" style={{ marginLeft: '10px' }}>
                Edit
            </Button>
        </Link>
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

                        title={
                            <Link to={"/wizyty/" + item.id}>
                                <Button >{item.status}</Button>
                            </Link>
                        }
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
        {popup.show && (
            <DeletePopup
                handleDeleteTrue={handleDeleteTrue}
                handleDeleteFalse={handleDeleteFalse}
            />
        )}
    </>
    );
}

export default Patients;