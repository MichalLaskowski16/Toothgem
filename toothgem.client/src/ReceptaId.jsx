import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, Button, Input } from 'antd';
import { useNavigate } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function ReceptaId() {
    const [recepta, setRecepta] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedRecepta, setEditedRecepta] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
      getRecepta();
    }, []);

    async function getRecepta() {
        const url = `https://localhost:7098/api/recepta/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setRecepta(data);
            setEditedRecepta(data);
        }
    }

    async function deleteRecepta() {
        const url = `https://localhost:7098/api/recepta/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            console.log("Recepta zostala usunieta.");
            navigateTo("/recepta/");
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deleteRecepta();
        setPopup({ show: false, id: null });
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const response = await fetch(`https://localhost:7098/api/recepta/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editedRecepta),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedRecepta = await response.json();
            setRecepta(updatedRecepta);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedRecepta(prev => ({ ...prev, [name]: value }));
    };

    if (!recepta) {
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
                            name="data"
                            value={editedRecepta.data}
                            onChange={handleChange}
                        />
                    ) : recepta.data}
                    bordered={false}
                    style={{ width: '100%', boxShadow: "2px 2px 10px steelblue", borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Save</Button>
                        ) : null
                    }
                >
                    <p><strong>Lek:</strong>
                        {isEditing ? (
                            <Input
                                name="lek"
                                value={editedRecepta.lek}
                                onChange={handleChange}
                            />
                        ) : (
                            ` ${recepta.lek} PLN`
                        )}
                    </p>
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

export default ReceptaId;