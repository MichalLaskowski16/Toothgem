/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button, Dropdown, message, Typography } from 'antd';
import DeletePopup from './DeletePopup.jsx'
import { useNavigate, Link } from "react-router-dom";
import { Col, Row } from 'antd';
import { FcLeave } from "react-icons/fc";
import { PiToothLight } from "react-icons/pi";
import Dokument from './Dokument.jsx';
import NewMedicalHistory from './NewMedicalHistory.jsx';
import NewMedicalProcedure from './NewMedicalProcedure.jsx';
import dayjs from 'dayjs';


const style = { background: '#0092ff', padding: '8px 0' };
function WizytaId() {
    const { id } = useParams();
    const navigateTo = useNavigate();
    const [visible, setVisible] = useState(false);
    const [visibleMH, setVisibleMH] = useState(false);
    const [visibleProcedure, setVisibleProcedure] = useState(false);
    const [appointment, setAppointment] = useState();
    const [selectedTooth, setSelectedTooth] = useState(null);

    const handleButtonClick = e => {
        message.info(`Wizyta ${items[e.key - 1]["label"]}`);
        updateAppointmentStatus(items[e.key - 1]["label"])
    };


    useEffect(() => {
        console.log("isVisible changed: ", visible);
    }, [visible]);

    async function updateAppointmentStatus(status) {
        var updatedAppointment = {
            "data": appointment.data,
            "pacjentId": appointment.pacjentId,
            "pracownikId": appointment.pracownikId,
            "placowkaId": appointment.placowkaId,
            "status": status,
            "opis": appointment.opis

        };
        var url = `https://localhost:7098/api/wizyta/${id}`;
        await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedAppointment),
        });

        getAppointment();
    }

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

    async function deleteInvoice(fid) {
        console.log(fid);
        var response = await fetch(`https://localhost:7098/api/faktura/${fid}`, {
            method: 'DELETE',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });

        window.location.reload();
    }

    async function deleteReceipt(rid) {
        console.log(rid);
        var response = await fetch(`https://localhost:7098/api/paragon/${rid}`, {
            method: 'DELETE',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });

        window.location.reload();
    }

    async function deleteMedicalHistory(mhid) {
        console.log(mhid);
        var response = await fetch(`https://localhost:7098/api/historiamedyczna/${mhid}`, {
            method: 'DELETE',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });

        window.location.reload();
    }

    async function deleteMedicalProcedure(mpid) {
        console.log(mpid);
        var response = await fetch(`https://localhost:7098/api/zabiegwizyta/${mpid}`, {
            method: 'DELETE',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });

        window.location.reload();
    }


    if (!appointment) {
        return <div>Ładowanie danych wizyty...</div>;
    }

    var zabiegi = appointment["wizytaZabiegis"] === undefined
        ? new Array()
        : appointment["wizytaZabiegis"]

    var medicalHistory = appointment["historiaMedycznas"] === undefined
        ? new Array()
        : appointment["historiaMedycznas"]

    medicalHistory = medicalHistory.map((h, index) => (
        <div key={h.id || index}>
            <p>{h.opis} <Button shape="circle" size="small" type="text" onClick={() => deleteMedicalHistory(h.id)}>&#x1F6AB;</Button></p>
            <p>&#129463; {h.zab && h.zab.nazwa ? h.zab.nazwa : ''}, {h.zab && h.zab["prawoLewo"] ? h.zab["prawoLewo"] : ''}, {h.zab && h.zab["goraDol"] ? h.zab["goraDol"]: ''}</p>
        </div>
    ));

    zabiegi = zabiegi.map((h, index) => (
        <div key={h.id || index}>
            <p>&#128300; <b>{h.zabieg && h.zabieg.nazwa ? h.zabieg.nazwa: ''}</b> <Button shape="circle" size="small" type="text" onClick={() => deleteMedicalProcedure(h.id)}>&#x1F6AB;</Button></p>
            <p>&#129463; {h.zab && h.zab.nazwa ? h.zab.nazwa : ''}, {h.zab && h.zab["prawoLewo"]}, {h.zab && h.zab["goraDol"]}</p>
            <p>&#128270; {h.zabieg && h.zabieg.opis ? h.zabieg.opis: '' }</p>
            <p>&#128184; {h.ilosc ? h.ilosc : ''} x {h.zabieg && h.zabieg.cena ? h.zabieg.cena: ''} PLN</p>
        </div>
    ));

    const faktury = appointment["fakturas"].map((f, index) => (
        <div key={f.id || index}>
            <Link to={"/faktura/" + f.id}> {f.sygnatura}</Link> <Button size="small" type="text" onClick={() => deleteInvoice(f.id)}>&#x1F6AB; </Button>
        </div>
    ));

    const paragony = appointment["paragons"].map((f, index) => (
        <div key={f.id || index}>
            <Link to={"/paragon/" + f.id}> {f.sygnatura}</Link><Button size="small" type="text" onClick={() => deleteReceipt(f.id)}>&#x1F6AB; </Button>
        </div>
    ));

    return (
        <> 
            <Row gutter={[16, 16]} justify="start" align="top">
                <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', marginTop: "10px", marginLeft: "10px", height: '50vh', overflow: 'hidden' }} bodyStyle={{ height: '100%',overflowY: 'auto', padding: '16px'}}>
                        &#128210; {appointment["status"]}
                        <Divider />
                        &#128197; {dayjs(appointment.data).format("YYYY-MM-DD")}
                        <Divider />
                        &#128358; {dayjs(appointment.godzinaOd, "HH:mm:ss").format("HH:mm")} – {dayjs(appointment.godzinaDo, "HH:mm:ss").format("HH:mm")}
                        <Divider />
                        &#127971; {appointment["placowka"]["nazwa"]}
                        <Divider />
                        <Link to={"/lekarze/" + appointment["pracownik"]["id"]}>&#128104; lek. {appointment["pracownik"]["imie"]} {appointment["pracownik"]["nazwisko"]}</Link>
                        <Divider />
                        &#x1F4D1; {appointment["opis"]}
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', marginTop: "10px", height: "50vh", overflow: 'hidden' }} bodyStyle={{ height: '100%', overflowY: 'auto', padding: '16px' }}>
                        <p style={{ textAlign: "center",}}>&#x1F680; Akcje</p>
                        <Divider />
                        <Link to={"/pacjenci/" + appointment["pacjent"]["id"]}><Button type="primary" style={{ backgroundColor: '#9869ff', borderColor: '#9869ff', width: '100%', fontSize: 'clamp(8px, 2.5vw, 12px)' }}>&#128103; {appointment["pacjent"]["imie"] + " " + appointment["pacjent"]["nazwisko"]}</Button></Link>
                        <Divider />
                        <Dropdown menu={menuProps}>
                            <Button type="primary" style={{ backgroundColor: '#ff69b4', borderColor: '#ff69b4' }}>
                                STATUS WIZYTY                         
                            </Button>
                        </Dropdown>
                        <Divider />
                        <Button type="primary" style={{ backgroundColor: '#69b4ff', borderColor: '#69b4ff', marginRight: '10px' }} onClick={() => { setVisible(true); }} disabled={zabiegi.length===0}>
                            Dokument
                        </Button>
                        <Divider />
                        {faktury}
                        <Divider />
                        {paragony}
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                    <List pagination={{ pageSize: 5 }} header={<div style={{ textAlign: "center" }}>&#128203; Historia medyczna</div>} style={{ backgroundColor: "white", height: "50vh", marginTop: "10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={medicalHistory.reverse()} size="small" renderItem={(item, index) => (
                        <List.Item>
                            {item}
                        </List.Item>
                    )} />
                </Col>
                <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                    <List pagination={{ pageSize: 3 }} header={<div style={{ textAlign: "center" }}>&#128300; Zabiegi</div>} style={{ backgroundColor: "white", height: "50vh", marginTop: "10px", marginRight:"10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={zabiegi.reverse()} size="small" renderItem={(item, index) => (
                        <List.Item>
                            {item }
                        </List.Item>
                    )} />


                </Col>
            </Row>
            <Row>
                <Col span={24}>
                    <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px" }}>
                        <Button disabled={selectedTooth === null ? true : false} type="primary" style={{ marginRight: '10px' }} onClick={() => { setVisibleMH(true); }}>Dodaj historie medyczna</Button>
                        <Button disabled={selectedTooth === null ? true : false} onClick={() => { setVisibleProcedure(true); console.log(selectedTooth) }}>Dodaj zabieg</Button>
                        <Divider></Divider>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(1px, 1vw, 6px)', transform: 'rotate(180deg)', margin:'20px' }}>
                                {Array.from({ length: 16 }).map((_, tooth) => (
                                    <button
                                        key={tooth+1}
                                        style={{
                                            width: '40px',
                                            height: '50px',
                                            borderRadius: '50% 50% 0 0',
                                            border: selectedTooth === tooth + 1 ? '#a8dee0' : '2px solid #ccc',
                                            transform: 'rotate(180deg)', 
                                            cursor: 'pointer',
                                            backgroundColor: selectedTooth === tooth + 1? '#a8dee0' : '#fff' 
                                        }}
                                        onClick={() => setSelectedTooth((prev) => (prev === tooth + 1 ? null : tooth + 1))}
                                    >
                                        {tooth + 1}
                                    </button>
                                ))}
                            </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(1px, 1vw, 6px)', transform: 'rotate(180deg)' }}>
                                {Array.from({ length: 16 }).map((_, tooth) => (
                                    <button
                                        key={tooth+17}
                                        style={{
                                            width: '40px',
                                            height: '50px',
                                            borderRadius: '0 0 50% 50%',
                                            backgroundColor: selectedTooth === tooth + 17 ? '#a8dee0' : '#fff',
                                            border: selectedTooth === tooth + 17 ? '#a8dee0' : '2px solid #ccc',
                                            transform: 'rotate(180deg)', 
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => setSelectedTooth((prev) => (prev === tooth + 17 ? null : tooth + 17))}
                                    >
                                        {tooth + 17}
                                    </button>
                                ))}
                            </div>
                   
                    </Card>
                </Col>
            </Row>
            <Dokument zabiegi={appointment["wizytaZabiegis"]} isVisible={visible} onCancel={() => setVisible(false)} appointment={id} />
            <NewMedicalHistory tooth={selectedTooth} isVisible={visibleMH} onCancel={() => setVisibleMH(false)} appointment={id} />
            <NewMedicalProcedure tooth={selectedTooth} isVisible={visibleProcedure} onCancel={() => setVisibleProcedure(false)} appointment={id} />
        </>
    );

}
export default WizytaId;