import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Space, Card, Button, Input, message, List, Divider, InputNumber } from 'antd';
import DeletePopup from './DeletePopup.jsx';
import NewMaterialPlacowka from './NewMaterialPlacowka.jsx';
import axios from 'axios';

function PlacowkaId() {
    const [placowka, setPlacowka] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedPlacowka, setEditedPlacowka] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const [materialy, setMaterialy] = useState([]);
    const [visibleMaterialModal, setVisibleMaterialModal] = useState(false);
    const [editedMaterialId, setEditedMaterialId] = useState(null);
    const [editedMaterialPlacowkaId, setEditedMaterialPlacowkaId] = useState(null);
    const [editedMaterialIlosc, setEditedMaterialIlosc] = useState(0);

    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getPlacowka();
        getMaterialy();
    }, []);

    async function getPlacowka() {
        try {
            const response = await axios.get(`https://localhost:7098/api/placowka/${id}`);
            setPlacowka(response.data);
            setEditedPlacowka(response.data);
        } catch (error) {
            console.error('Błąd ładowania placówki:', error);
            message.error('Nie udało się załadować placówki.');
        }
    }
    
    async function getMaterialy() {
        try {
            const response = await axios.get(`https://localhost:7098/api/materialplacowka/placowka/${id}`);
            if (response.status === 200) {
                setMaterialy(response.data);
            } else {
                console.error("Błąd serwera przy ładowaniu materiałów:", response);
                message.error('Nie udało się załadować materiałów.');
            }
        } catch (error) {
            console.error('Błąd ładowania materiałów:', error.response ? error.response.data : error.message);
            message.error('Nie udało się załadować materiałów.');
        }
    }

    const handleEditMaterial = (materialPlacowkaId, materialId, ilosc) => {
        setEditedMaterialPlacowkaId(materialPlacowkaId);
        setEditedMaterialId(materialId);
        setEditedMaterialIlosc(ilosc);
    };

    const handleSaveMaterial = async () => {
        try {
            const response = await axios.put(`https://localhost:7098/api/materialplacowka/${editedMaterialPlacowkaId}`, {
                materialId: editedMaterialId,
                placowkaId: parseInt(id),
                ilosc: editedMaterialIlosc
            });

            if (response.status === 200) {
                message.success("Ilość materiału została zaktualizowana.");
                getMaterialy();
                setEditedMaterialId(null);
                setEditedMaterialPlacowkaId(null);
                setEditedMaterialIlosc(0);
            } else {
                message.error("Nie udało się zaktualizować ilości.");
            }
        } catch (error) {
            console.error('Błąd zapisywania ilości materiału:', error);
            message.error("Nie udało się zapisać zmian.");
        }
    };

    async function deleteMaterial(mpId) {
        try {
            const response = await axios.delete(`https://localhost:7098/api/materialplacowka/${mpId}`);
            if (response.status === 200) {
                message.success("Materiał usunięty.");
                if (materialy.length === 1) {
                    setMaterialy([]);
                } else {
                    getMaterialy();
                }
            } else {
                message.error("Nie udało się usunąć materiału.");
            }
        } catch (error) {
            console.error('Błąd usuwania materiału:', error);
            message.error("Nie udało się usunąć materiału.");
        }
    }
    
    async function deletePlacowka() {
        try {
            const response = await axios.delete(`https://localhost:7098/api/placowka/${id}`);
            if (response.status === 200) {
                navigateTo("/placowki/");
                message.success("Placówka została usunięta.");
            } else {
                message.error("Placówka nie została usunięta.");
            }
        } catch (error) {
            console.error('Błąd usuwania placówki:', error);
            message.error("Nie udało się usunąć placówki.");
        }
    }
    
    const handleEdit = () => setIsEditing(true);

    const handleSave = async () => {
        try {
            const response = await axios.put(`https://localhost:7098/api/placowka/${id}`, editedPlacowka);
            if (response.status === 200) {
                setPlacowka(response.data);
                setIsEditing(false);
                message.success("Zapisano zmiany.");
            } else {
                message.error("Błąd podczas zapisu.");
            }
        } catch (error) {
            console.error('Błąd zapisywania placówki:', error);
            message.error("Nie udało się zapisać zmian.");
        }
    };

    if (!placowka) return <p><em>Ładowanie...</em></p>;

    return (
        <>
            <Space direction="vertical" style={{ width: '100%', padding: '20px' }}>
                <Card
                    title={isEditing ? (
                        <Input
                            name="nazwa"
                            value={editedPlacowka.nazwa}
                            onChange={e => setEditedPlacowka({ ...editedPlacowka, nazwa: e.target.value })}
                        />
                    ) : placowka.nazwa}
                    extra={
                        <>
                            <Button danger onClick={() => setPopup({ show: true, id })}>
                                Usuń
                            </Button>
                            <Button type="primary" onClick={handleEdit} style={{ marginLeft: 10 }}>
                                Edytuj
                            </Button>
                            {isEditing && <Button type="default" onClick={handleSave} style={{ marginLeft: 10 }}>Zapisz</Button>}
                        </>
                    }
                />

                <Card title="Materiały przypisane do placówki">
                    {materialy && materialy.length > 0 ? (
                        <List
                            dataSource={materialy}
                            renderItem={(m) => (
                                <List.Item
                                    key={m.id}
                                    actions={[
                                        <Button danger size="small" onClick={() => deleteMaterial(m.id)} key={`delete-${m.id}`}>
                                            &#x1F5D1;
                                        </Button>,
                                        <Button type="primary" size="small" onClick={() => handleEditMaterial(m.id, m.material.id, m.ilosc)} key={`edit-${m.id}`}>
                                            Edytuj ilość
                                        </Button>
                                    ]}
                                >
                                    {m.material?.nazwa || "Nieznany materiał"} – {m.ilosc} szt.
                                </List.Item>
                            )}
                        />
                    ) : (
                        <p>Brak materiałów przypisanych do placówki</p>
                    )}
                    <Divider />
                    <Button type="primary" onClick={() => setVisibleMaterialModal(true)}>Dodaj materiał</Button>
                </Card>
            </Space>

            {popup.show && (
                <DeletePopup
                    handleDeleteTrue={deletePlacowka}
                    handleDeleteFalse={() => setPopup({ show: false, id: null })}
                />
            )}

            <NewMaterialPlacowka
                isVisible={visibleMaterialModal}
                onCancel={() => setVisibleMaterialModal(false)}
                placowkaId={parseInt(id)}
            />

            {editedMaterialPlacowkaId && (
                <div style={{
                    width: "300px",
                    padding: "20px",
                    background: "#fff",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                }}>
                    <h3>Edycja ilości materiału</h3>
                    <InputNumber
                        min={1}
                        max={1000}
                        value={editedMaterialIlosc}
                        onChange={(value) => setEditedMaterialIlosc(value)}
                    />
                    <Space style={{ marginTop: 10 }}>
                        <Button type="primary" onClick={handleSaveMaterial}>Zapisz</Button>
                        <Button onClick={() => setEditedMaterialPlacowkaId(null)}>Anuluj</Button>
                    </Space>
                </div>
            )}
        </>
    );
}

export default PlacowkaId;