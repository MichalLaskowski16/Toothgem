import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, Button, Input } from 'antd';
import { useNavigate } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function PlacowkaId() {
    const [placowka, setPlacowka] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedPlacowka, setEditedPlacowka] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getPlacowka();
    }, []);

    async function getPlacowka() {
        const url = `https://localhost:7098/api/placowka/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setPlacowka(data);
            setEditedPlacowka(data);
        }
    }

    async function deletePlacowka() {
        const url = `https://localhost:7098/api/placowka/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            console.log("Placowka zosta³a usuniêta.");
            navigateTo("/placowka/");
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deletePlacowka();
        setPopup({ show: false, id: null });
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const response = await fetch(`https://localhost:7098/api/placowka/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editedPlacowka),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedPlacowka = await response.json();
            setPlacowka(updatedPlacowka);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedPlacowka(prev => ({ ...prev, [name]: value }));
    };

    if (!placowka) {
        return <p><em>Loading...</em></p>;
    }

    return (
        <>
            <Button danger className="delete-button" onClick={handleDelete}>
                Delete
            </Button>
            <Button type="primary" className="edit-button" onClick={handleEdit} style={{ marginLeft: '10px' }}>
                Edit
            </Button>

            <Space direction="vertical" style={{ width: '100%', padding: '20px' }}>
                <Card
                    title={isEditing ? (
                        <Input
                            name="nazwa"
                            value={editedPlacowka.nazwa}
                            onChange={handleChange}
                        />
                    ) : placowka.nazwa}
                    bordered={false}
                    style={{ width: '100%', boxShadow: "2px 2px 10px steelblue", borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Save</Button>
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

export default PlacowkaId;