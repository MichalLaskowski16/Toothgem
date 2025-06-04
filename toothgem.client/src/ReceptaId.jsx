import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Space, Card, Button, Input, Select, message } from 'antd';
import DeletePopup from './DeletePopup.jsx';

import { fetchPacjentById, fetchPracownikById } from './utils/apiHelpers';
import { getEntityById } from './utils/entityCache';

const { Option } = Select;

export default function ReceptaId() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recepta, setRecepta] = useState(null);
  const [edited, setEdited] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [popup, setPopup] = useState(false);

  // 1) pobierz receptę
  useEffect(() => {
    (async () => {
      const res = await fetch(`https://localhost:7098/api/recepta/${id}`);
      if (!res.ok) return;
      const data = await res.json();
      data.data = data.data.split('T')[0];
      setRecepta(data);
      setEdited(data);
    })();
  }, [id]);

  // 2) z cache + helperów pobierz pełne obiekty
  const [pacjent, setPacjent] = useState(null);
  const [pracownik, setPracownik] = useState(null);

  useEffect(() => {
    if (!recepta) return;
    
    getEntityById('pacjent', recepta.pacjentId, fetchPacjentById)
      .then(setPacjent)
      .catch(console.error);
    getEntityById('pracownik', recepta.pracownikId, fetchPracownikById)
      .then(setPracownik)
      .catch(console.error);
  }, [recepta]);

  // handlers
  const handleEdit    = () => setIsEditing(true);
  const handleDelete  = () => setPopup(true);
  const handleCancel  = () => setPopup(false);
  const handleConfirm = async () => {
  var response=  await fetch(`https://localhost:7098/api/recepta/${id}`, { method: 'DELETE' });

  if (response.ok) {
          message.success("Recepta została usunięta");
          navigate('/recepta');
   }
   else {
        message.error("Nie udało się usunąć recepty.");
   }

  };

  const handleChange = e => {
    const { name, value } = e.target;
    setEdited(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const body = { ...edited };
    const res = await fetch(`https://localhost:7098/api/recepta/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
      if (res.ok) {
          const updated = await res.json();
          setRecepta(updated);
          setIsEditing(false);
          message.success("Recepta została zaktualizowana.");
      } else {
          message.error("Nie udało się zaktualizować recepty.");  
      }
  };

  if (!recepta) return <p><em>Ładuję…”</em></p>;

  return (
    <>
      <Button danger onClick={handleDelete} style={{marginLeft: 8}}>Usuń</Button>
      <Button type="primary" onClick={handleEdit} style={{ marginLeft: 8 }}>Edytuj</Button>

      <Space direction="vertical" style={{ width: '100%', padding: 20 }}>
        <Card
          title={
            isEditing
              ? <Input type="date" name="data" value={edited.data} onChange={handleChange} />
              : `Data: ${recepta.data}`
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
            <strong>Lek:</strong>{' '}
            {isEditing
              ? <Input name="lek" value={edited.lek} onChange={handleChange} />
              : recepta.lek}
          </p>
          
          <p>
            <strong>Opis:</strong>{' '}
            {isEditing
              ? <Input.TextArea name="opis" value={edited.opis} onChange={handleChange} />
              : recepta.opis || 'Brak'}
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

