import React, { useEffect, useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { updateAddress } from './utils/apiHelpers/adresApiHelper.js';
import { updatePracownikById, getLekarzById} from './utils/apiHelpers/pracownikApiHelper.js'

function LekarzEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [adresId, setAdresId] = useState(null);

    useEffect(() => {
        async function loadLekarz() {
            try {
                const data = await getLekarzById(id);
                form.setFieldsValue({
                    email: data.email,
                    haslo: '', // hasło puste na start
                    imie: data.imie,
                    nazwisko: data.nazwisko,
                    pesel: data.pesel,
                    telefon: data.telefon,
                    zarobki: data.zarobki,
                    ulica: data.adres.ulica,
                    nrDomu: data.adres.nrDomu,
                    nrMieszkania: data.adres.nrMieszkania,
                    miejscowosc: data.adres.miejscowosc
                });
;
                setAdresId(data.adres.id);
            } catch (err) {
                message.error("Nie udało się załadować danych lekarza.");
            }
        }

        loadLekarz();
    }, [id, form]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const addressUpdate = await updateAddress(adresId, values.ulica, values.nrDomu, values.nrMieszkania, values.miejscowosc);
            const response = await updatePracownikById(id, {
                  'email': values.email,
                  'haslo': values.haslo,
                  'imie': values.imie,
                  'nazwisko': values.nazwisko,
                  'pesel': values.pesel,
                  'telefon': values.telefon,
                  'zarobki': values.zarobki,
                  'adresId': values.adresId,
                  'rolaId': 1                  
            });

            
            message.success("Dane lekarza zaktualizowane.");
            navigate(`/lekarze/${id}`);
        } catch (err) {
            console.log(addressUpdate);
            console.log(response);
            message.error("Błąd aktualizacji lekarza.");
        }
        setLoading(false);
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ maxWidth: 600, margin: '0 auto', marginTop: 40 }}
        >
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                <Input />
            </Form.Item>
            <Form.Item name="haslo" label="Hasło (nowe)">
                <Input.Password />
            </Form.Item>
            <Form.Item name="imie" label="Imię" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="nazwisko" label="Nazwisko" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="pesel" label="PESEL" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="telefon" label="Telefon" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="zarobki" label="Zarobki" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="ulica" label="Ulica" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item name="nrDomu" label="Nr domu" rules={[{ required: true }]}>
                <Input type="number" />
            </Form.Item>
            <Form.Item name="nrMieszkania" label="Nr mieszkania" rules={[{ required: true }]}>
                <Input type="number" />
            </Form.Item>
            <Form.Item name="miejscowosc" label="Miejscowość" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading}>
                    Zapisz zmiany
                </Button>
            </Form.Item>
        </Form>
    );
}

export default LekarzEdit;
