import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button } from 'antd';
import DeletePopup from './DeletePopup.jsx'
import { useNavigate, Link } from "react-router-dom";
import { Col, Row } from 'antd';
const style = { background: '#0092ff', padding: '8px 0' };
function WizytaId() {
    const { id } = useParams(); 
    const navigateTo = useNavigate();
    const [appointment, setAppointment] = useState();

    async function getAppointment() {
        var url = `https://localhost:7098/api/wizyta/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setAppointment(data);
        }
    }

    useEffect(() => {
        getAppointment();
    }, []);


    if (!appointment) {
        return <div>£adowanie danych wizyty...</div>;
    }
    return (
        <>
            <Row gutter={6} justify="start" align="middle">
                <Col span={4}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px 10px 10px 10px", height: "50vh" }}>
                        &#128100; {appointment["id"]}
                        <Divider />
                        &#128231; {appointment["status"]}
                    </Card>
                </Col>
                <Col xs={{ span: 2, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
                <Col xs={{ span: 2, offset: 1 }} lg={{ span: 6, offset: 2 }}>
                    Col
                </Col>
            </Row>
            
        </>
    );

}
export default WizytaId;