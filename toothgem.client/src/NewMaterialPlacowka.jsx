import React, { useEffect, useState } from 'react';
import { Form, Select, InputNumber, Button, Space, message } from 'antd';
import axios from 'axios';

const { Option } = Select;

function NewMaterialPlacowka({ isVisible, onCancel, placowkaId }) {
    const [form] = Form.useForm();
    const [materialy, setMaterialy] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isVisible) {
            axios.get('/api/material')
                .then(response => setMaterialy(response.data))
                .catch(error => console.error('Błąd ładowania materiałów:', error))
                .finally(() => setLoading(false));
        }
    }, [isVisible]);

    const onFinish = async (values) => {
        const payload = {
            placowkaId: placowkaId,
            materialId: values.material,
            ilosc: values.ilosc
        };

        console.log(payload);

        const response = await fetch("https://localhost:7098/api/materialplacowka", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            message.success("Dodano materiał.");
            onCancel();
            window.location.reload();
        } else {
            const errorText = await response.text();
            console.error("Błąd serwera:", response.status, errorText);
            message.error("Nie udało się dodać materiału.");
        }

    };

    if (!isVisible) return null;

    return (
        <div style={{
            width: "50vh",
            position: "absolute",
            top: "50%",
            left: "50%",
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)",
            transform: "translate(-50%, -50%)"
        }}>
            <Form onFinish={onFinish} form={form} labelCol={{ span: 8 }} wrapperCol={{ span: 8 }}>
                <Form.Item name="ilosc" label="Ilość" rules={[{ required: true }]}>
                    <InputNumber min={1} max={1000} defaultValue={1} />
                </Form.Item>
                <Form.Item name="material" label="Materiał" rules={[{ required: true }]}>
                    <Select loading={loading} allowClear>
                        {materialy.map(m => (
                            <Option key={m.id} value={m.id}>
                                {m.nazwa}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit">
                            Zapisz
                        </Button>
                        <Button onClick={onCancel}>
                            Anuluj
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </div>
    );
}

export default NewMaterialPlacowka;