// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Layout, DatePicker, TimePicker, Select, message } from 'antd';
import { useNavigate } from "react-router-dom";
import './index.css';

function WizytaNew() {
    const navigateTo = useNavigate();

    const [pacjenci, setPacjenci] = useState([]);
    const [pracownicy, setPracownicy] = useState([]);
    const [placowki, setPlacowki] = useState([]);
    const [godzinyPracy, setGodzinyPracy] = useState([]);
    const [czasPracyInfo, setCzasPracyInfo] = useState(null);

    useEffect(() => {
        fetch('https://localhost:7098/api/pacjent')
            .then(response => response.json())
            .then(data => setPacjenci(data));

        fetch('https://localhost:7098/api/pracownik')
            .then(response => response.json())
            .then(data => setPracownicy(data.results));

        fetch('https://localhost:7098/api/placowka')
            .then(response => response.json())
            .then(data => setPlacowki(data.results));

        fetch('https://localhost:7098/api/czasPracy')
            .then(response => response.json())
            .then(data => setGodzinyPracy(data));
    }, []);

    async function onFinish(values) {
        const date = values["data"].format("YYYY-MM-DD");
        const startTime = values["godzinaOd"].format("HH:mm");
        const endTime = values["godzinaDo"].format("HH:mm");

        function timeToMinutes(t) {
            const parts = t.split(':');
            return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
        }

        const startMinutes = timeToMinutes(startTime);
        const endMinutes = timeToMinutes(endTime);

        const godzinyPracownika = godzinyPracy.filter(p => p.pracownikId === values["pracownikId"]);
        const pracownikCzasPracy = godzinyPracownika.find(p => p.data.split('T')[0] === date);

        if (!pracownikCzasPracy) {
            message.error(`Nie znaleziono godzin pracy dla pracownika na dzień ${date}.`);
            return;
        }

        if (startMinutes >= endMinutes) {
            message.error("Godzina zakończenia musi być późniejsza niż godzina rozpoczęcia.");
            return;
        }

        if (startMinutes < timeToMinutes(pracownikCzasPracy.czasOd) || endMinutes > timeToMinutes(pracownikCzasPracy.czasDo)) {
            message.error(
                `Wizyta musi mieścić się w godzinach pracy pracownika w dniu ${date} (od ${pracownikCzasPracy.czasOd} do ${pracownikCzasPracy.czasDo}).`
            );
            return;
        }

        const pacjentResponse = await fetch(`https://localhost:7098/api/pacjent/${values["pacjentId"]}/wizyty?data=${date}`);
        const pacjentWizytyRaw = await pacjentResponse.json();
        const wizytyPacjenta = Array.isArray(pacjentWizytyRaw)
            ? pacjentWizytyRaw
            : pacjentWizytyRaw?.wizyty || [];

        const pacjentKolizja = wizytyPacjenta.find(wizyta => {
            if (wizyta.data.split('T')[0] !== date) return false;

            const wizytaStart = timeToMinutes(wizyta.godzinaOd);
            const wizytaEnd = timeToMinutes(wizyta.godzinaDo);

            return !(endMinutes <= wizytaStart || startMinutes >= wizytaEnd);
        });

        if (pacjentKolizja) {
            message.error(
                `Pacjent ma już zaplanowaną wizytę w tym czasie (${pacjentKolizja.godzinaOd} - ${pacjentKolizja.godzinaDo}) w dniu ${date}.`
            );
            return;
        }

        const pracownikResponse = await fetch(`https://localhost:7098/api/pracownik/${values["pracownikId"]}/wizyty?data=${date}`);
        const pracownikWizytyRaw = await pracownikResponse.json();
        const wizytyPracownika = Array.isArray(pracownikWizytyRaw)
            ? pracownikWizytyRaw
            : pracownikWizytyRaw?.wizyty || [];

        const pracownikKolizja = wizytyPracownika.find(wizyta => {
            if (wizyta.data.split('T')[0] !== date) return false;

            const wizytaStart = timeToMinutes(wizyta.godzinaOd);
            const wizytaEnd = timeToMinutes(wizyta.godzinaDo);

            return !(endMinutes <= wizytaStart || startMinutes >= wizytaEnd);
        });

        if (pracownikKolizja) {
            message.error(
                `Pracownik ma już zaplanowaną wizytę w tym czasie (${pracownikKolizja.godzinaOd} - ${pracownikKolizja.godzinaDo}) w dniu ${date}.`
            );
            return;
        }

        const response = await fetch(`https://localhost:7098/api/wizyta`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                data: date,
                pacjentId: values["pacjentId"],
                pracownikId: values["pracownikId"],
                placowkaId: values["placowkaId"],
                status: "Zaplanowana",
                opis: values["opis"],
                godzinaOd: startTime,
                godzinaDo: endTime
            })
        });

        if (response.ok) {
            const wizyta = await response.json();
            navigateTo("/wizyty/" + wizyta["id"]);
        } else {
            message.error("Wizyta nie została utworzona.");
        }
    }

    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <Layout style={{ alignItems: "center" }}>
            <Form
                name="basic"
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 16 }}
                style={{ width: 600, marginTop: "20px" }}
                initialValues={{ remember: true }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                onValuesChange={(changedValues, allValues) => {
                    const data = allValues["data"];
                    const pracownikId = allValues["pracownikId"];

                    if (data && pracownikId) {
                        const dateStr = data.format("YYYY-MM-DD");
                        const godzinyPracownika = godzinyPracy.filter(p => p.pracownikId === pracownikId);
                        const pracownikCzasPracy = godzinyPracownika.find(p => p.data.split('T')[0] === dateStr);

                        if (pracownikCzasPracy) {
                            setCzasPracyInfo(`Czas pracy pracownika na ${dateStr} to: ${pracownikCzasPracy.czasOd.slice(0, 5)} - ${pracownikCzasPracy.czasDo.slice(0, 5)}`);
                        } else {
                            setCzasPracyInfo(`Brak czasu pracy pracownika na ${dateStr}`);
                        }
                    } else {
                        setCzasPracyInfo(null);
                    }
                }}
                autoComplete="on"
            >
                <Form.Item
                    label="Data"
                    name="data"
                    rules={[{ required: true, message: 'Data jest wymagana!' }]}
                >
                    <DatePicker
                        style={{ width: '100%' }}
                        format="YYYY-MM-DD"
                    />
                </Form.Item>

                <Form.Item
                    label="Pracownik"
                    name="pracownikId"
                    rules={[{ required: true, message: 'Pracownik jest wymagany!' }]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz pracownika"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {pracownicy.map(pracownik => {
                            const displayText = `${pracownik.id} - ${pracownik.imie} ${pracownik.nazwisko}`;
                            return (
                                <Select.Option key={pracownik.id} value={pracownik.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>
                </Form.Item>

                {czasPracyInfo && (
                    <div style={{ textAlign: 'center', width: '100%', marginBottom: 16 }}>
                        <span style={{ fontStyle: 'italic', color: '#555' }}>
                            {czasPracyInfo}
                        </span>
                    </div>
                )}

                <Form.Item
                    label="Godzina rozpoczęcia"
                    name="godzinaOd"
                    rules={[{ required: true, message: 'Godzina rozpoczęcia jest wymagana!' }]}
                >
                    <TimePicker
                        format="HH:mm"
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    label="Godzina zakończenia"
                    name="godzinaDo"
                    rules={[{ required: true, message: 'Godzina zakończenia jest wymagana!' }]}
                >
                    <TimePicker
                        format="HH:mm"
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    label="Pacjent"
                    name="pacjentId"
                    rules={[{ required: true, message: 'Pacjent jest wymagany!' }]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz pacjenta"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {pacjenci.map(pacjent => {
                            const displayText = `${pacjent.id} - ${pacjent.imie} ${pacjent.nazwisko}`;
                            return (
                                <Select.Option key={pacjent.id} value={pacjent.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Placówka"
                    name="placowkaId"
                    rules={[{ required: true, message: 'Placówka jest wymagana!' }]}
                >
                    <Select
                        showSearch
                        placeholder="Wybierz placówkę"
                        style={{ width: '100%' }}
                        filterOption={(input, option) => {
                            return option?.children.toLowerCase().includes(input.toLowerCase());
                        }}
                    >
                        {placowki.map(placowka => {
                            const displayText = placowka.nazwa;
                            return (
                                <Select.Option key={placowka.id} value={placowka.id}>
                                    {displayText}
                                </Select.Option>
                            );
                        })}
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Opis"
                    name="opis"
                    rules={[{ required: true, message: 'Opis jest wymagany!' }]}
                >
                    <Input.TextArea rows={4} />
                </Form.Item>

                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Zatwierdź
                    </Button>
                </Form.Item>
            </Form>
        </Layout>
    );
}

export default WizytaNew;
