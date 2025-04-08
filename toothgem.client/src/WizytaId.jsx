import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button, Dropdown, message, Typography } from 'antd';
import DeletePopup from './DeletePopup.jsx'
import { useNavigate, Link } from "react-router-dom";
import { Col, Row } from 'antd';
import { FcLeave } from "react-icons/fc";





const style = { background: '#0092ff', padding: '8px 0' };
function WizytaId() {
    const { id } = useParams(); 
    const navigateTo = useNavigate();
    const [appointment, setAppointment] = useState();
    

    const handleButtonClick = e => {
        message.info('Click on left button.');
        console.log('click left button', e);
    };

    async function getAppointment() {
        var url = `https://localhost:7098/api/wizyta/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setAppointment(data);
        }
    }

    const items = [
        {
            label: 'Zaplanowana',
            key: '1',
        },
        {
            label: 'Zrealizowana',
            key: '2',
        },
        {
            label: 'Odwolana',
            key: '3',
            danger: true,
        },
    ];

    const menuProps = {
        items,
        onClick: handleButtonClick,
    };

    useEffect(() => {
        getAppointment();
    }, []);




    if (!appointment) {
        return <div>£adowanie danych wizyty...</div>;
    }

    const medicalHistory = appointment["historiaMedycznas"].map((h, index) => (
        <div key={h.id || index}>
            <p>{h.opis}</p>
            <p>&#129463; {h.zab.nazwa}, {h.zab["prawoLewo"]}, {h.zab["goraDol"]}</p>
        </div>
    ));

    const zabiegi = appointment["wizytaZabiegis"].map((h, index) => (
        <div key={h.id || index}>
            <p>&#128300; <b>{h.zabieg.nazwa}</b> <button onClick={() => message.info('Usun wizyte')}>X</button></p>
            <p>&#129463; {h.zab.nazwa}, {h.zab["prawoLewo"]}, {h.zab["goraDol"]}</p>
            <p>&#128270; {h.zabieg.opis}</p>
            <p>&#128184; {h.ilosc} x {h.zabieg.cena} PLN</p>
        </div>
    ));


    return (
        <>
            <Row gutter={6} justify="start" align="top">
                <Col span={4}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px 10px 10px 10px", height: "50vh" }}>
                        &#128210; {appointment["status"]}
                        <Divider />
                        &#128358; {appointment["data"].replace("T", " ")}
                        <Divider />
                        &#127971; {appointment["placowka"]["nazwa"]}
                        <Divider />
                        <Link to={"/pracownicy/" + appointment["pracownik"]["id"]}>&#128104; lek. {appointment["pracownik"]["imie"]} {appointment["pracownik"]["nazwisko"]}</Link>
                        <Divider />
                        &#x1F4D1; {appointment["opis"]}
                    </Card>
                </Col>
                <Col span={6}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px", height: "50vh" }}>
                        <Link to={"/pacjenci/" + appointment["pacjent"]["id"]}><Button type="primary" style={{ backgroundColor: '#9869ff', borderColor: '#9869ff' }}>&#128103; {appointment["pacjent"]["imie"] + " " + appointment["pacjent"]["nazwisko"]}</Button></Link>
                        <Divider />
                        <Dropdown menu={menuProps}>
                            <Button type="primary" style={{ backgroundColor: '#ff69b4', borderColor: '#ff69b4' }}>
                                STATUS WIZYTY                          
                            </Button>
                        </Dropdown>
                        <Divider />
                    </Card>
                </Col>
                <Col span={5}>
                    <List pagination={{ pageSize: 3 }} header={<div style={{ textAlign: "center" }}>&#128203; Historia medyczna</div>} style={{ backgroundColor: "white", width: "35vh", height: "50vh", margin: "10px 10px 10px 10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={medicalHistory} size="small" renderItem={(item, index) => (
                        <List.Item>
                            {item}
                        </List.Item>
                    )} />
                </Col>
                <Col span={6}>
                    <List pagination={{ pageSize: 3 }} header={<div style={{ textAlign: "center" }}>&#128300; Zabiegi</div>} style={{ backgroundColor: "white", width: "35vh", height: "50vh", margin: "10px 10px 10px 10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={zabiegi} size="small" renderItem={(item, index) => (
                        <List.Item>
                            {item }
                        </List.Item>
                    )} />


                </Col>
            </Row>
            
        </>
    );

}
export default WizytaId;