import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Space, Card, Button, Input, Select } from 'antd';
import DeletePopup from './DeletePopup.jsx';

import { fetchPacjentById, fetchPracownikById, fetchZwolnienieById } from './utils/apiHelpers.js';
import { getEntityById } from './utils/entityCache.js';

const { Option } = Select;

export default function ZwolnienieId() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [zwolnienie, setZwolnienie] = useState(null);
  const [edited, setEdited] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [popup, setPopup] = useState(false);

  // 1) pobierz zwolnienie
  useEffect(() => {
      (async () => {
      const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`);
      if (!res.ok) return;
      
      const data = await res.json();
      console.log(data);
      setZwolnienie(data);
      setEdited(data);
    })();
  }, [id]);

  // 2) z cache + helperów pobierz pełne obiekty
  const [pacjent, setPacjent] = useState(null);
  const [pracownik, setPracownik] = useState(null);

  useEffect(() => {
    if (!zwolnienie) return;
    
    getEntityById('pacjent', zwolnienie.pacjentId, fetchPacjentById)
      .then(setPacjent)
      .catch(console.error);
    getEntityById('pracownik', zwolnienie.pracownikId, fetchPracownikById)
      .then(setPracownik)
      .catch(console.error);
  }, [zwolnienie]);

  // handlers
  const handleEdit    = () => setIsEditing(true);
  const handleDelete  = () => setPopup(true);
  const handleCancel  = () => setPopup(false);
  const handleConfirm = async () => {
    await fetch(`https://localhost:7098/api/zwolnienie/${id}`, { method: 'DELETE' });
    navigate('/zwolnienie');
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setEdited(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const body = { ...edited };
    const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      const updated = await res.json();
      setZwolnienie(updated);
      setIsEditing(false);
    }
  };

  if (!zwolnienie) return <p><em>Ładuję…”</em></p>;

  return (
    <>
      <Button danger onClick={handleDelete} style={{marginLeft: 8}}>Delete</Button>
      <Button type="primary" onClick={handleEdit} style={{ marginLeft: 8 }}>Edit</Button>

      <Space direction="vertical" style={{ width: '100%', padding: 20 }}>
        <Card
          title={
            isEditing
              ? <Input type="date" name="data" value={edited.data} onChange={handleChange} />
              : `Data: ${zwolnienie.data}`
          }
          extra={isEditing && <Button onClick={handleSave}>Save</Button>}
          style={{ width: '100%', boxShadow: '2px 2px 10px steelblue', borderRadius: 4 }}
        >

<p>
            <strong>Pacjent:</strong>{' '}
            {isEditing
              ? <Select
                  value={edited.pacjentId}
                  style={{ width: 200 }}
                  onChange={val => setEdited(prev => ({ ...prev, pacjentId: val }))}
                >
                  {pacjent && (
                    <Option value={pacjent.id}>
                      {pacjent.imie} {pacjent.nazwisko}
                    </Option>
                  )}
                </Select>
              : pacjent
                ? `${pacjent.imie} ${pacjent.nazwisko}`
                : 'Ładowanie...'}
          </p>

          <p>
            <strong>Data wystawienia:</strong>{' '}
            {isEditing
              ? <Input name="dataWystawienia" value={edited.dataWystawienia} onChange={handleChange} />
              : zwolnienie.dataWystawienia}
          </p>

          <p>
            <strong>Data Od:</strong>{' '}
            {isEditing
              ? <Input name="dataOd" value={edited.dataOd} onChange={handleChange} />
              : zwolnienie.dataOd}
          </p>
          
          <p>
            <strong>Data Do:</strong>{' '}
            {isEditing
              ? <Input name="dataDo" value={edited.dataDo} onChange={handleChange} />
              : zwolnienie.dataDo}
          </p>
          <p>
            <strong>Opis:</strong>{' '}
            {isEditing
              ? <Input.TextArea name="opis" value={edited.opis} onChange={handleChange} />
              : zwolnienie.opis || 'Brak'}
          </p>

          <p>
            <strong>Pracownik:</strong>{' '}
            {isEditing
              ? <Select
                  value={edited.pracownikId}
                  style={{ width: 200 }}
                  onChange={val => setEdited(prev => ({ ...prev, pracownikId: val }))}
                >
                  {pracownik && (
                    <Option value={pracownik.id}>
                      {pracownik.imie} {pracownik.nazwisko}
                    </Option>
                  )}
                </Select>
              : pracownik
                ? `${pracownik.imie} ${pracownik.nazwisko}`
                : 'Ładowanie...'}
          </p>
        </Card>
      </Space>

      {popup && (
        <DeletePopup
          handleDeleteTrue={handleConfirm}
          handleDeleteFalse={handleCancel}
        />
      )}
    </>
  );
}

