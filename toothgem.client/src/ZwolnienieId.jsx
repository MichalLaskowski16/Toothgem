import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Space, Card, Button, Input, Select, message } from 'antd';
import DeletePopup from './DeletePopup.jsx';

import { fetchPacjentById, fetchPracownikById } from './utils/apiHelpers.js';
import { getEntityById } from './utils/entityCache.js';
import { deleteZwolnienieById, getZwolnienieById, updateZwolnienieById } from './utils/apiHelpers/zwolnienieApiHelper.js';
import { getPacjentById } from './utils/apiHelpers/pacjentApiHelper.js';
import { getPracownikById } from './utils/apiHelpers/pracownikApiHelper.js';

const { Option } = Select;

export default function ZwolnienieId() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [zwolnienie, setZwolnienie] = useState(null);
  const [edited, setEdited] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [popup, setPopup] = useState(false);
  const [pacjent, setPacjent] = useState(null);
  const [pracownik, setPracownik] = useState(null);

  useEffect(() => {
    getZwolnienieById(id)
    .then(setZwolnienie);
  }, [id]);
  

  useEffect(() => {
    if (!zwolnienie) return;
    getPacjentById(zwolnienie.pacjentId)
    .then(setPacjent);
    getPracownikById(zwolnienie.pracownikId)
    .then(setPracownik);
  }, [zwolnienie]);

  const handleEdit    = () => setIsEditing(true);
  const handleDelete  = () => setPopup(true);
  const handleCancel  = () => setPopup(false);
  const handleConfirm = async () => {
    const response = await deleteZwolnienieById(id);
    if (response === 200) {
      message.success("Zwolnienie zostało usunięte.");  
      navigate('/zwolnienie'); 
    } else {
      message.error("Nie udało się usunąć zwolnienia.");
    }
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setEdited(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const body = { ...edited };
    const updated = await updateZwolnienieById(id, body);
    if (updated !== null) {
      setZwolnienie(updated);
      setIsEditing(false);
      message.success("Zwolnienie zostało zaktualizowane.");
    } else {
      message.error("Nie udało się zaktualizować zwolnienia.");
    }
  };

  if (!zwolnienie) return <p><em>Ładuję…”</em></p>;

  return (
    <>
      <Button danger onClick={handleDelete} style={{marginLeft: 8}}>Usuń</Button>
      <Button type="primary" onClick={handleEdit} style={{ marginLeft: 8 }}>Edytuj</Button>

      <Space direction="vertical" style={{ width: '100%', padding: 20 }}>
        <Card
          title={
            isEditing
              ? <Input type="date" name="data" value={edited.dataWystawienia} onChange={handleChange} />
              : `Zwolnienie: #${zwolnienie.id}`
          }
          extra={isEditing && <Button onClick={handleSave}>Zapisz</Button>}
                  style={{ width: '100%', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', borderRadius: 4 }}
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
              ? <Input type="date" name="dataWystawienia" value={edited.dataWystawienia} onChange={handleChange} />
              : zwolnienie.dataWystawienia}
          </p>

          <p>
            <strong>Data Od:</strong>{' '}
            {isEditing
              ? <Input type="date" name="dataOd" value={edited.dataOd} onChange={handleChange} />
              : zwolnienie.dataOd}
          </p>
          
          <p>
            <strong>Data Do:</strong>{' '}
            {isEditing
              ? <Input type="date" name="dataDo" value={edited.dataDo} onChange={handleChange} />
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

