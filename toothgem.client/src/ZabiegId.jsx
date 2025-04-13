import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Space, Card, Button, Input } from 'antd';
import { useNavigate } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function ZabiegId() {
    const [zabieg, setZabieg] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedZabieg, setEditedZabieg] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getZabieg();
    }, []);

    async function getZabieg() {
        const url = `https://localhost:7098/api/zabieg/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setZabieg(data);
            setEditedZabieg(data);
        }
    }

    async function deleteZabieg() {
        const url = `https://localhost:7098/api/zabieg/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            console.log("Zabieg zosta³ usuniêty.");
            navigateTo("/zabiegi/");
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deleteZabieg();
        setPopup({ show: false, id: null });
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const response = await fetch(`https://localhost:7098/api/zabieg/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editedZabieg),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedZabieg = await response.json();
            setZabieg(updatedZabieg);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedZabieg(prev => ({ ...prev, [name]: value }));
    };

    if (!zabieg) {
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
                            value={editedZabieg.nazwa}
                            onChange={handleChange}
                        />
                    ) : zabieg.nazwa}
                    bordered={false}
                    style={{ width: '100%', boxShadow: "2px 2px 10px steelblue", borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Save</Button>
                        ) : null
                    }
                >
                    <p><strong>Cena:</strong>
                        {isEditing ? (
                            <Input
                                name="cena"
                                value={editedZabieg.cena}
                                onChange={handleChange}
                            />
                        ) : (
                            `${zabieg.cena} PLN`
                        )}
                    </p>

                    <p><strong>Opis:</strong>
                        {isEditing ? (
                            <Input.TextArea
                                name="opis"
                                value={editedZabieg.opis}
                                onChange={handleChange}
                                rows={4}
                            />
                        ) : (
                            zabieg.opis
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

export default ZabiegId;