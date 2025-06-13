

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, List, Button, Row, Col, Modal, DatePicker, TimePicker, Form, Input, Select, message } from 'antd';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { getSpecjalizacje } from './utils/apiHelpers/specjalizacjaApiHelper.js';
import { getLekarzById, addSpecjalizacjaToLekarz, removeSpecjalizacjaFromLekarz, 
deleteLekarzById
 } from './utils/apiHelpers/pracownikApiHelper.js';
import { createCzasPracy } from './utils/apiHelpers/czasPracyApiHelper.js';
import { getPlacowkas } from './utils/apiHelpers/placowkaApiHelper.js';
import DzienKalendarzLekarza from './DzienKalendarzLekarza.jsx';
import DeletePopup from './DeletePopup.jsx';
import dayjs from 'dayjs';

function LekarzId() {
    const { id } = useParams();
    const navigateTo = useNavigate();

    const [lekarz, setLekarz] = useState();
    const [specjalizacje, setSpecjalizacje] = useState([]);
    const [placowki, setPlacowki] = useState([]);
    const [form] = Form.useForm();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [nowaSpecjalizacja, setNowaSpecjalizacja] = useState();

    

    const [popup, setPopup] = useState({
        show: false,
        id: null,
    });
    
    const loadData = async () => {
        try {
            const lekarzData = await getLekarzById(id);
            const specData = await getSpecjalizacje();
            const placowkaData = await getPlacowkas();
            console.log(placowkaData.results)
            setLekarz(lekarzData);
            setSpecjalizacje(specData);
            setPlacowki(placowkaData.results);
        } catch (err) {
            message.error("Błąd ładowania danych");
        }
    };


    useEffect(() => {
        loadData();
    }, []);


    const handleDodajCzasPracy = async () => {
        try {
            const values = await form.validateFields();
            const dto = {
                pracownikId: parseInt(id),
                placowkaId: values.placowkaId,
                data: values.data.format("YYYY-MM-DD"),
                czasOd: values.czasOd.format("HH:mm"),
                czasDo: values.czasDo.format("HH:mm")
            };
            const res = await createCzasPracy(dto);
            console.log(res.text);
            message.success("Dodano czas pracy.");
            setIsModalVisible(false);
        } catch(error) {
            message.error(`Nie udało się dodać godzin pracy. ErrorMessage: ${error.message}`);
        }
    };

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

    const handleDeleteTrue = async () => {
        if (popup.show && popup.id) {
            const idToDelete = popup.id;
            setPopup({
                show: false,
                id: null,
            });
            
            try {
                await deleteLekarzById(idToDelete);
                message.success("Lekarz został usunięty.");
                navigateTo("/lekarze");
            } catch (error) {
                message.error("Nie udało się usunąć lekarza.");
            }
        }
    };
    


        if (lekarz === undefined || lekarz === null) {
            return <div style={{ padding: 24 }}><p>Ładowanie danych lekarza...</p></div>;
        } else {
        return (<>
            <div style={{ padding: 24 }}>
            <Space direction="horizontal" align="end" style={{ marginBottom: 16, margin: "1" }}>
                <Link to={`/wizyty/nowy`}>
                    <Button type="dashed">Dodaj wizytę</Button>
                </Link>

                <Button type="default" onClick={() => setIsModalVisible(true)}>
                    Dodaj Godziny Pracy
                </Button>

                <Link to={`/kalendarz`}>
                    <Button>Pokaż cały kalendarz</Button>
                </Link>

                <Link to={`/lekarze/${id}/edycja`}>
                    <Button type="primary" style={{ marginLeft: '10px' }}>
                        Edytuj
                    </Button>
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
                { specjalizacje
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
        <Modal
            title="Dodaj czas pracy"
            visible={isModalVisible}
            onCancel={() => { 
                setIsModalVisible(false);
                form.resetFields();
            }}
            onOk={handleDodajCzasPracy}
            okText="Zapisz"
            cancelText="Anuluj"
            >
                <Form layout="vertical" form={form}>
                    <Form.Item
                        name="placowkaId"
                        label="Placówka"
                        rules={[{required: true, message: "Wybierz placówkę"}]}
                    >
                        <Select placeholder="Wybierz placówkę">
                            {Array.isArray(placowki) && placowki.map((placowka) => (
                                <Select.Option key={placowka.id} value={placowka.id}>
                                    <strong>{placowka.nazwa}</strong>
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="data"
                        label="Data"
                        rules={[{ required: true, message: "Wybierz datę"}]}
                        >
                            <DatePicker style={{ width: '100%'}} />
                    </Form.Item>

                    <Form.Item
                        name="czasOd"
                        label="Podaj godzinę rozpoczęcia"
                        rules={[{ required: true, message: "Podaj godzinę rozpoczęcia"}]}
                    >
                        <TimePicker format="HH:mm" style={{width: '100%'}} />
                    </Form.Item>

                    <Form.Item
                        name="czasDo"
                        label="Podaj godzinę zakończenia"
                        rules={[{ required: true, message: "Podaj godzinę zakończenia"}]}
                    >
                        <TimePicker format="HH:mm" style={{width: '100%'}} />
                    </Form.Item>
                </Form>
            </Modal>
        </>
        );
        
    }
}

export default LekarzId;