import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Space, Card, Button, Input, message } from 'antd';
import { useNavigate, Link } from "react-router-dom";
import DeletePopup from './DeletePopup.jsx';

function FakturaId() {
    const [faktura, setFaktura] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedFaktura, setEditedFaktura] = useState({});
    const [popup, setPopup] = useState({ show: false, id: null });
    const { id } = useParams();
    const navigateTo = useNavigate();

    useEffect(() => {
        getFaktura();
    }, []);

    async function getFaktura() {
        const url = `https://localhost:7098/api/faktura/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            setFaktura(data);
            setEditedFaktura(data);
        }
    }

    async function deleteFaktura() {
        const url = `https://localhost:7098/api/faktura/${id}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                'Accept': 'application/json'
            },
        });

        if (response.ok) {
            navigateTo("/faktury/");
            message.success("Faktura została usunięta.")
        } else {
            message.error("Faktura nie została usunięta.")
        }
    }

    const handleDelete = () => {
        setPopup({ show: true, id });
    };

    const handleDeleteFalse = () => {
        setPopup({ show: false, id: null });
    };

    const handleDeleteTrue = () => {
        deleteFaktura();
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
            body: JSON.stringify(editedFaktura),
        });

        if (response.ok) {
            setIsEditing(false);
            const updatedFaktura = await response.json();
            setFaktura(updatedFaktura);
            message.success("Faktura została zaktualizowana.")
        } else {
            message.error("Faktura nie została zaktualizowana.")
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedFaktura(prev => ({ ...prev, [name]: value }));
    };

   

    if (!faktura) {
        return <p><em>Loading...</em></p>;
    }


    const wizyta = faktura["wizyta"] === undefined 
        ? new Array()
        : faktura["wizyta"]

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
                            value={editedFaktura.sygnatura}
                            onChange={handleChange}
                        />
                    ) : faktura.sygnatura}
                    bordered={false}
                    style={{ width: '100%', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: "3px" }}
                    extra={
                        isEditing ? (
                            <Button onClick={handleSave} type="primary">Save</Button>
                        ) : null
                    }
                >
                    <p>Vat: {faktura.vat}</p>
                    <p>NIP: {faktura.nip}</p>
                    <p>Data: {faktura.data.replace("T", " ").slice(0, -4)}</p>
                    <p>Wizyta: <Link to={"/wizyty/" + faktura.wizyta.id}> {faktura.wizyta.id}</Link></p>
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

export default FakturaId;