/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Skeleton, Card, List, Button, Row, Col, Image, message } from 'antd';
import DeletePopup from './DeletePopup.jsx'
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
// eslint-disable-next-line react/prop-types
function Patients() {
    const navigateTo = useNavigate();
    const [patient, setPatient] = useState();
    const [image, setImage] = useState();

    const [popup, setPopup] = useState({
        show: false,
        id: null,
    });
    const { id } = useParams(); 

    useEffect(() => {
        getPatient();
    }, []);


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            
        }
    };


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
            message.success("Pacjent zostal usuniety");
            navigateTo("/pacjent/lista");
        }
        else {

            message.error("Nie udało się usunąć pacjenta.");
        }
    }

    async function getPatient() {
        var url = `https://localhost:7098/api/pacjent/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setPatient(data);
        } else {
            message.error("Nie udało się pobrać pacjenta");
        }
    }


    if (patient === undefined) {

        return (<Skeleton active title={"Pobieranie pacjenta." } />);

    }


    const contents = patient === undefined
        ? <Skeleton active/>
        : patient;



    const wizyty = contents["wizyty"] === undefined
        ? new Array()
        : contents["wizyty"]

    const recepty = contents["recepty"] === undefined
        ? new Array()
        : contents["recepty"]

    const zwolenienia = contents["zwolnieniesId"] === undefined
        ? new Array()
        : contents["zwolnieniesId"]

    const receptaList = recepty.map((h, index) => (
        <div key={h.id || index}>
            <Link to={`/recepta/${h.id}`} style={{ margin: "0,0,0,0;" }}>Recepta #{h.id} : {h.lek} </Link>
        </div>
    ));

    const zwolenieniaList = zwolenienia.map(index => (
        <div key={index}>
            <Link to={`/zwolnienie/${index}`} style={{ margin: "0,0,0,0;" }}> <Button type="primary" style={{ backgroundColor: '#ff69b4', borderColor: '#ff69b4' }}>	&#128995; Dokument #{index }</Button> </Link>
        </div>
    ));

    const images = contents["rtgs"] === undefined
        ? new Array()
        : contents["rtgs"]

    const rtgsList = images.map((h, index) => (
        <div key={h.id || index}>
            <Image width={250 } heigh="50"  src={`data:image/jpeg;base64,${h.zdjecie}` }></Image>
        </div>
    ));


    const handleUpload = async () => {
        var url = `https://localhost:7098/api/rtg`.concat("?pacjentId=", id, "&opis=", `${id}-${Date.now()}`, "&data=", new Date().toISOString().split('T')[0]);
        const formData = new FormData();
        formData.append('file', image);

        console.log(formData)
        var response = await fetch(url, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            message.success('Zdjęcie zapisane');
            window.location.reload();
        } else {
            message.success('Błąd zapisu');
        }
    };



    return (<>
        <Button danger='true' className="delete-button" onClick={() => handleDelete(id)}>
        Usuń
        </Button>
        <Link to={`/pacjenci/${contents['id']}/edycja`} style={{ margin: "0,0,0,0;" }}>
            <Button type="primary" className="edit-button" style={{ marginLeft: '10px' }}>
                Edytuj
            </Button>
        </Link>

            <Row gutter={[16, 16]} justify="start" align="top">
            <Col xs={24} sm={12} md={12} lg={6} xl={6}>

                <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', marginTop: "10px", marginLeft: "10px", height: '50vh', overflow: 'hidden' }}>
                &#128100; {contents["imie"]} {contents["nazwisko"]}
                <Divider/>
                &#128231; {contents["email"]}
                <Divider />&#128222; {contents["telefon"]}<Divider />
                &#127968; {contents["adres"] && contents["adres"]["ulica"] ? contents["adres"]["ulica"] : ''} {contents["adres"] && contents["adres"]["nrDomu"] ? contents["adres"]["nrDomu"] : ''}
                /{contents["adres"] && contents["adres"]["nrMieszkania"] ? contents["adres"]["nrMieszkania"] : ''}, {contents["adres"] && contents["adres"]["miejscowosc"] ? contents["adres"]["miejscowosc"] : ''}
                <Divider />
                &#128271;: {contents["pesel"]}
                
            </Card>
            </Col>

            <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                <List pagination={{ pageSize: 5 }} header={<div style={{ textAlign: "center" }}> 	&#127973; Wizyty</div>} style={{ backgroundColor: "white", height: "50vh", marginTop: "10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={wizyty} size="small" renderItem={(item, index) => (
                    <List.Item>
                    <List.Item.Meta

                        title={
                            <Link to={"/wizyty/" + item.id}>
                                    <Button type="primary" style={{ backgroundColor: '#21cacf', borderColor: '#8ef3f5' }}>{item.status}</Button>
                            </Link>
                        }
                        description={item.data.replace("T", " ") }
                            
                        />
                    </List.Item>
                    )} />
                </Col>
            <Col xs={24} sm={12} md={12} lg={6} xl={6}>
                <List header={<div style={{ textAlign: "center" }}>&#128138; Recepty</div>} style={{ backgroundColor: "white", height: "50vh", marginTop: "10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={receptaList} size="small" renderItem={(item, index) => (
                <List.Item>
                        {item}
                </List.Item>
                    )} />
            </Col>
            <Col xs={24} sm={12} md={12} lg={6} xl={6}>
    
                <List header={<div style={{ textAlign: "center" }}>&#128716; Zwolnienia</div>} style={{ backgroundColor: "white", height: "50vh", margin: "10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={zwolenieniaList} size="small" renderItem={(item, index) => (
                        <List.Item>
                            {item}
                        </List.Item>
                    )} />
         
                </Col>
        </Row>
        <Row>
            <Col span={24}>
                <Card style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px', margin: "10px" }}>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        
                    />
                    <Button onClick={handleUpload} disabled={!image}>
                        Dodaj zdjecie
                    </Button>
                </Card>
            </Col>
        </Row>
        <Row>
            <Col span={24}>
                <List grid={{
                    gutter: 16,
                    xs: 1,
                    sm: 2,
                    md: 3,
                    lg: 4,
                    xl: 4,
                    xxl: 6,
                }} pagination={{ pageSize: 3, position: "bottom", align: "left" }} header={<div style={{ textAlign: "center" }}>&#128716; RTG</div>} style={{ backgroundColor: "white", height: "30vh", margin: "10px", boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: '8px' }} itemLayout="horizontal" dataSource={rtgsList} size="small" renderItem={(item, index) => (
                    <List.Item>
                        {item}
                    </List.Item>
                )} />
            </Col>
        </Row>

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