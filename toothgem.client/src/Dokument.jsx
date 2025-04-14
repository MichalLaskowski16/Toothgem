import React from 'react';
import { useEffect, useState } from 'react';
import { Button, Form, Input, Select, Space, Card } from 'antd';
import { useNavigate } from "react-router-dom";
const { Option } = Select;
function Dokument({ zabiegi, isVisible, onCancel, appointment }) {
    const navigateTo = useNavigate();
    const [form] = Form.useForm();
    const [visible, setVisible] = useState(true);
    const [nipVisible, setnipDisabled] = useState(false)
    const [cost, setCost] = useState(0)


    const disableNipItem = e => {
        e == 'receipt' ? setnipDisabled(true) : setnipDisabled(false)
    }

    async function onFinish(values) {

        var body = {
            "data": new Date().toISOString(),
            "kwota": values["cost"],
            "vat": values["vat"],
            "wizytaId": appointment
        }

        var url = ''
        if (values["document-type"] === 'invoice') {
            url = `https://localhost:7098/api/faktura`;
            body["nip"] = values["nip"];
            body["sygnatura"] = `FV-${Date.now()}`
        } else {
            url = `https://localhost:7098/api/paragon`;
            body["sygnatura"] = `PA-${Date.now()}`
        }

        console.log(url)
        console.log(body)
        
        var response = await fetch(url, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify(body)
        });

        window.location.reload();

       
    };

    useEffect(() => {
        const suma = zabiegi.reduce((acc, h) => {
            const ilosc = h.ilosc || 0;
            const cena = h.zabieg?.cena || 0;
            return acc + ilosc * cena;
        }, 0);

        form.setFieldsValue({ cost: suma.toFixed(2) });
    }, [zabiegi]);

    const listaZabiegow = zabiegi.map((h, index) => (
        <div key={h.id || index} style={{ margin: '5px' }}>
            <p>{h.id}. {h.zabieg.nazwa} | {h.ilosc} | {h.zabieg.cena}</p>
        </div>
        
    ));

    if (!isVisible) return null;

    return (
        <div style={{width:"50vh", position: "absolute", top: "50%", left: "50%", backgroundColor: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)", transform: "translate(-50%, -50%)", }}>
            <Form onFinish={onFinish} form={form} style={{textAlign:"right" }} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} >
                <Form.Item name="document-type" label="Dokument" rules={[{ required: true }]}>
                    <Select onChange={disableNipItem}>
                        <Option value="invoice">Faktura</Option>
                        <Option value="receipt">Paragon</Option>
                    </Select>
                </Form.Item>
                <Form.Item name="nip" label="NIP" rules={[{ required: !nipVisible }]}>
                    <Input disabled={nipVisible } />
                </Form.Item>
                {listaZabiegow}
                <Form.Item name="cost" label="Kwota" rules={[{ required: true }]}>
                    <Input value={cost } disabled/>
                </Form.Item>
                <Form.Item name="vat" label="Vat" rules={[{ required: true }]}>
                    <Select>
                        <Option value="5">5%</Option>
                        <Option value="8">8%</Option>
                        <Option value="12">12%</Option>
                        <Option value="23">23%</Option>
                    </Select>
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit">
                            Submit
                        </Button>
                        <Button onClick={onCancel}>
                            Cancel
                        </Button>
                    </Space>
                </Form.Item>

            </Form>
        </div>
    );
}


export default Dokument;