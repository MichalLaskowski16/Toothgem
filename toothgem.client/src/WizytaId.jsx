import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button, Dropdown, message } from 'antd';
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
                <Col span={5}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px", height: "50vh", display: "flex", justifyContent: "center", columnDirection:"horizontal" }}>
                        <Link to={"/pacjenci/" + appointment["pacjent"]["id"]}><Button className="open-btn">&#128103; {appointment["pacjent"]["imie"] + " " + appointment["pacjent"]["nazwisko"]}</Button></Link>
                        <Divider />
                        <Dropdown menu={menuProps}>
                            <Button className="open-btn1">
                                STATUS WIZYTY                          
                            </Button>
                        </Dropdown>
                        <Divider />
                    </Card>
                </Col>
                <Col xs={{ span: 2, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
            </Row>
            
        </>
    );

}
export default WizytaId;