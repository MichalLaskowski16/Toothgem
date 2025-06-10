import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Space, Card, Button, Input, message } from 'antd';
import { useNavigate, Link } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function ParagonId() {
    const [paragon, setParagon] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedParagon, setEditedParagon] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getParagon();
    }, []);

    async function getParagon() {
        const url = `https://localhost:7098/api/paragon/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setParagon(data);
            setEditedParagon(data);
        }
    }

    async function deleteParagon() {
        const url = `https://localhost:7098/api/paragon/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            navigateTo("/paragony/");
            message.success("Paragon został usunięty.")
        } else {
            message.error("Paragon nie został usunięty.")
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deleteParagon();
        setPopup({ show: false, id: null });
    };

    const handleEdit = () => {
        //setIsEditing(true);
        console.log(wizyta)
    };

    const handleSave = async () => {
        const response = await fetch(`https://localhost:7098/api/faktura/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editedParagon),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedFaktura = await response.json();
            setParagon(updatedFaktura);
            message.success("Paragon został zaktualizowany.")
        } else {
            message.error("Paragon nie został zaktualizowany.")
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedParagon(prev => ({ ...prev, [name]: value }));
    };



    if (!paragon) {
        return <p><em>Loading...</em></p>;
    }


    const wizyta = paragon["wizyta"] === undefined
        ? new Array()
        : paragon["wizyta"]

    const zabiegi = wizyta?.wizytaZabiegis?.map((c, index) => (
        < div key={c.id || index} >
            <p>{c.ilosc}x {c.zabieg.cena}zł: {c.zabieg.nazwa}</p>
        </div >
    ));


    return (
        <>
            <Button danger onClick={handleDelete}>
                Usuń
            </Button>

            <Space direction="vertical" style={{ width: '100%', padding: '20px' }}>
                <Card
                    title={isEditing ? (
                        <Input
                            name="sygnatura"
                            value={editedParagon.sygnatura}
                            onChange={handleChange}
                        />
                    ) : paragon.sygnatura}
                    bordered={false}
                    style={{ width: '100%', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Zapisz</Button>
                        ) : null
                    }
                >
                    <p>Vat: {paragon.vat}</p>
                    <p>Data: {paragon.data.replace("T", " ").slice(0, -4)}</p>
                    <p>Wizyta: <Link to={"/wizyty/" + paragon.wizyta.id}> {paragon.wizyta.id}</Link></p>
                    <p>{zabiegi}</p>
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

export default ParagonId;