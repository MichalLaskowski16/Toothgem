import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { message, Space, Card, Button, Input } from 'antd';
import { useNavigate } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function MaterialId() {
    const [material, setMaterial] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedMaterial, setEditedMaterial] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getMaterial();
    }, []);

    async function getMaterial() {
        const url = `https://localhost:7098/api/material/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setMaterial(data);
            setEditedMaterial(data);
        }
    }

    async function deleteMaterial() {
        const url = `https://localhost:7098/api/material/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            navigateTo("/materialy/");
            message.success("Materiał został usunięty.");
        } else {
            message.error("Nie udało się usunać materiału.");
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deleteMaterial();
        setPopup({ show: false, id: null });
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const response = await fetch(`https://localhost:7098/api/material/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editedMaterial),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedMaterial = await response.json();
            setMaterial(updatedMaterial);
            message.success("Materiał został zaktualizowany.");
        }
        else {
            message.success("Nie udało się zaktualizować materiału.");
        }

    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedMaterial(prev => ({ ...prev, [name]: value }));
    };

    if (!material) {
        return <p><em>Loading...</em></p>;
    }

    return (
        <>
            <Button danger  onClick={handleDelete}>
                Usuń
            </Button>
            <Button type="primary"  onClick={handleEdit} style={{ marginLeft: '10px' }}>
                Edytuj
            </Button>

            <Space direction="vertical" style={{ width: '100%', padding: '20px' }}>
                <Card
                    title={isEditing ? (
                        <Input
                            name="nazwa"
                            value={editedMaterial.nazwa}
                            onChange={handleChange}
                        />
                    ) : material.nazwa}
                    bordered={false}
                    style={{ width: '100%', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Zapisz</Button>
                        ) : null
                    }
                >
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

export default MaterialId;