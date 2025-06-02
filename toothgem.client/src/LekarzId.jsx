

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button, Row, Col, Select, message } from 'antd';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { fetchLekarzById, fetchSpecjalizacjes, addSpecjalizacjaToLekarz, removeSpecjalizacjaFromLekarz } from './utils/apiHelpers.js';
import DzienKalendarzLekarza from './DzienKalendarzLekarza.jsx';
import DeletePopup from './DeletePopup.jsx';

function LekarzId() {
    const { id } = useParams();
    const navigateTo = useNavigate();

    const [lekarz, setLekarz] = useState();
    const [specjalizacje, setSpecjalizacje] = useState([]);
    const [nowaSpecjalizacja, setNowaSpecjalizacja] = useState();

    const [popup, setPopup] = useState({
        show: false,
        id: null,
    });
    
    const loadData = async () => {
        try {
            const lekarzData = await fetchLekarzById(id);
            const specData = await fetchSpecjalizacjes();
            setLekarz(lekarzData);
            setSpecjalizacje(specData);
        } catch (err) {
            message.error("Błąd ładowania danych");
        }
    };


    useEffect(() => {
        loadData();
    }, []);


    const handleDodajSpecjalizacje = async () => {
        try {
            if (!nowaSpecjalizacja) return;
            await addSpecjalizacjaToLekarz(id, nowaSpecjalizacja);
            message.success("Specjalizacja została dodana.");
            await loadData();
        } catch(err) {
            message.error("Nie udało się dodać specjalizacji");
        }
    };

    const handleUsunSpecjalizacje = async (specjalizacjaId) => {
        try {
            await removeSpecjalizacjaFromLekarz(id, specjalizacjaId);
            message.success('Specjalizacja usunięta');
            await loadData();
        } catch (err) {
            console.error(err);
            message.error("Błąd usuwania specjalizacji.");
        }
    };


    const handleDelete = (id) => {
        console.log("Delete doctor");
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
            deleteLekarz();
        }
    };

    async function deleteLekarz() {
        var url = `https://localhost:7098/api/pracownik/lekarze/${id}`;
        // console.log(url);
        const response = await fetch(url,
            {
                method: 'DELETE',
                headers: { "Content-Type": "application/json; charset=utf-8", 'Accept': 'application/json' },
            });
        if (response.ok) {
            navigateTo("/lekarze/");
            message.succes("Lekarz zostal usuniety.");
        } else {
            message.error("Nie można usunąć lekarza.");
        }
    }
    


        if (lekarz === undefined || lekarz === null) {
            return <div style={{ padding: 24 }}><p>Ładowanie danych lekarza...</p></div>;
        } else {
        return (<>
            <div style={{ padding: 24 }}>
            <Space direction="horizontal" align="end" style={{ marginBottom: 16, margin: "1" }}>
                <Link to={`/wizyty/nowy`}>
                    <Button type="dashed">Dodaj wizytę</Button>
                </Link>

                <Link to={`/kalendarz`}>
                    <Button>Pokaż cały kalendarz</Button>
                </Link>

                <Button danger='true' onClick={() => handleDelete(id)}>
                    Usuń lekarza
                </Button>

                

                
            </Space>
        <Row gutter={24}>
            <Col span={8}>
            <Card title="Dane lekarza" bordered>
                <p><strong>Imię i nazwisko:</strong> {lekarz.imie} {lekarz.nazwisko}</p>
                <p><strong>Email:</strong> {lekarz.email}</p>
                <p><strong>Telefon:</strong> {lekarz.telefon}</p>
                <p><strong>Adres:</strong> {lekarz.adres.ulica} {lekarz.adres.nrDomu}/{lekarz.adres.nrMieszkania}, {lekarz.adres.miejscowosc}</p>
            </Card>
            <Divider />
            <Card title="Specjalizacje">
            <List
                size="small"
                dataSource={lekarz.specjalizacje}
                renderItem={(item) => (
                <List.Item
                    actions={[
                    <Button
                        type="link"
                        danger
                        onClick={() => handleUsunSpecjalizacje(item.id)}
                    >
                        Usuń
                    </Button>
                    ]}
                >
                    {item.nazwa}
                </List.Item>
                )}
            />
            <Space style={{ marginTop: 16 }}>
                <Select
                placeholder="Dodaj specjalizację"
                style={{ width: 200 }}
                onChange={(value) => setNowaSpecjalizacja(value)}
                >
                {specjalizacje
                    .filter(s => !lekarz.specjalizacje.some(ls => ls.id === s.id))
                    .map(s => (
                    <Select.Option key={s.id} value={s.id}>
                        {s.nazwa}
                    </Select.Option>
                    ))}
                </Select>
                <Button type="primary" onClick={handleDodajSpecjalizacje}>
                Dodaj
                </Button>
            </Space>
            </Card>
            </Col>

            <Col span={16}>
            <Card
                title="Kalendarz"
                style={{ margin: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderRadius: "8px" }}
                >
                <DzienKalendarzLekarza lekarzId={lekarz.id} />
            </Card>
            </Col>
        </Row>
        </div>
        {popup.show && (
            <DeletePopup
                handleDeleteTrue={handleDeleteTrue}
                handleDeleteFalse={handleDeleteFalse}
            />
        )}
        </>
        );
        
    }
}

export default LekarzId;