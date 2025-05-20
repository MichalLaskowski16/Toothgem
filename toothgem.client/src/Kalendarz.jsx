import React, { useState, useRef, useEffect } from 'react';
import { DatePicker, Modal, Button, Form, Select, Radio, message } from 'antd';
import dayjs from 'dayjs';
import './index.css';
import { IoMdAdd } from "react-icons/io";
import { Link } from 'react-router-dom';
import { Space } from 'antd';

const PIXELS_PER_MINUTE = 1;
const HEADER_ROWS_COUNT = 1;
const START_HOUR = 8;
const END_HOUR = 19;

const generateGodziny = () => {
    const godziny = [];
    for (let h = START_HOUR; h <= END_HOUR; h++) {
        godziny.push(`${h.toString().padStart(2, '0')}:00`);
    }
    return godziny;
};

const getDaysInMonth = (year, month) => {
    const days = [];
    const date = dayjs(`${year}-${month}-01`);
    const daysInMonth = date.daysInMonth();

    for (let i = 1; i <= daysInMonth; i++) {
        days.push(dayjs(`${year}-${month}-${i.toString().padStart(2, '0')}`));
    }
    return days;
};

function Kalendarz() {
    const [date, setDate] = useState(dayjs());
    const [wizyty, setWizyty] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [searchType, setSearchType] = useState(null);
    const [selectedId, setSelectedId] = useState(null);
    const [pacjenci, setPacjenci] = useState([]);
    const [lekarze, setLekarze] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const gridRef = useRef(null);

    const year = date.year();
    const month = date.month() + 1;
    const dni = getDaysInMonth(year, month);
    const godziny = generateGodziny();

    const openModal = (event) => setSelectedEvent(event);
    const closeModal = () => setSelectedEvent(null);

    useEffect(() => {
        async function fetchUsers() {
            try {
                const [pacRes, lekRes] = await Promise.all([
                    fetch("https://localhost:7098/api/pacjent"),
                    fetch("https://localhost:7098/api/pracownik")
                ]);
                const pacData = await pacRes.json();
                const lekData = await lekRes.json();
                setPacjenci(pacData);
                setLekarze(lekData);
            } catch (err) {
                message.error("Nie udało się załadować danych użytkowników");
            }
        }
        fetchUsers();
    }, []);

    async function fetchFilteredAppointments() {
        if (!selectedId || !searchType) {
            console.warn("⚠️ Nie wybrano typu lub ID:", { selectedId, searchType });
            return;
        }

        setIsLoading(true);

        const base = searchType === "pacjent" ? "pacjent" : "pracownik";
        const url = `https://localhost:7098/api/${base}/${selectedId}`;

        console.log("🔍 Pobieram z API:", url);

        try {
            const response = await fetch(url);
            const data = await response.json();

            const wizytyApi = data.wizyty || [];
            console.log("🩺 Wizyty z API:", wizytyApi);

            const mapped = wizytyApi.map(wizyta => {
                return {
                    id: wizyta.id,
                    data: wizyta.data.split("T")[0],
                    godzinaStart: wizyta.godzinaOd.substring(0, 5),
                    godzinaKoniec: wizyta.godzinaDo.substring(0, 5),
                    opis: wizyta.opis,
                    osoba: searchType === "pacjent"
                        ? (wizyta.pracownik?.imie
                            ? `${wizyta.pracownik.imie} ${wizyta.pracownik.nazwisko}`
                            : `ID ${wizyta.pracownikId}`)
                        : (wizyta.pacjent?.imie
                            ? `${wizyta.pacjent.imie} ${wizyta.pacjent.nazwisko}`
                            : `ID ${wizyta.pacjentId}`)
                };
            });

            console.log("🧠 Zmapowane wizyty:", mapped);
            setWizyty(mapped);
        } catch (err) {
            console.error("💥 Błąd połączenia z API:", err);
            message.error("Błąd połączenia z API");
        }

        setIsLoading(false);
    }


    return (
        <div className="kalendarz-container">
            <Form layout="inline" style={{ marginBottom: 16 }}>
                <Form.Item label="Typ wyszukiwania">
                    <Radio.Group
                        value={searchType}
                        onChange={(e) => {
                            setSearchType(e.target.value);
                            setSelectedId(null);
                            setWizyty([]);
                        }}
                    >
                        <Radio.Button value="pacjent">Pacjent</Radio.Button>
                        <Radio.Button value="lekarz">Lekarz</Radio.Button>
                    </Radio.Group>
                </Form.Item>

                {searchType && (
                    <Form.Item label={searchType === "pacjent" ? "Pacjent" : "Lekarz"}>
                        <Select
                            showSearch
                            placeholder={`Wybierz ${searchType}a`}
                            style={{ width: 250 }}
                            onChange={(value) => setSelectedId(value)}
                            value={selectedId}
                            filterOption={(input, option) =>
                                option.children.toLowerCase().includes(input.toLowerCase())
                            }
                        >
                            {(searchType === "pacjent" ? pacjenci : lekarze).map((osoba) => (
                                <Select.Option key={osoba.id} value={osoba.id}>
                                    {`${osoba.id} - ${osoba.imie} ${osoba.nazwisko}`}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                )}

                <Form.Item>
                    <Button
                        type="primary"
                        onClick={fetchFilteredAppointments}
                        disabled={!selectedId}
                        loading={isLoading}
                    >
                        Wyszukaj
                    </Button>
                </Form.Item>

                <Form.Item>
                    <Space>
                        <Link to={"/wizyty/nowy"}>
                            <Button type="primary" icon={<IoMdAdd />}>
                                Dodaj wizytę
                            </Button>
                        </Link>

                        <Button onClick={() => window.location.href = "https://localhost:56559/wizyty"}>
                            Widok listy
                        </Button>
                    </Space>
                </Form.Item>
            </Form>

            <DatePicker
                picker="month"
                value={date}
                onChange={(val) => setDate(val)}
                format="MMMM YYYY"
                style={{ marginBottom: 16 }}
            />

            <div className="kalendarz-scroll-wrapper">
                <div className="kalendarz-wrapper">
                    <div
                        className="kalendarz-grid"
                        style={{ gridTemplateColumns: `80px repeat(${dni.length}, 100px)` }}
                        ref={gridRef}
                    >
                        <div className="header-cell" />
                        {dni.map((d) => (
                            <div
                                key={d.format('YYYY-MM-DD')}
                                className={`header-cell ${[6, 0].includes(d.day()) ? 'weekend' : ''}`}
                            >
                                {d.format('dd')}<br />{d.format('DD.MM')}
                            </div>
                        ))}
                        {godziny.map((godzina) => (
                            <React.Fragment key={godzina}>
                                <div className="hour-cell">{godzina}</div>
                                {dni.map((d) => (
                                    <div
                                        key={`${d.format('YYYY-MM-DD')}-${godzina}`}
                                        className={`cell ${[6, 0].includes(d.day()) ? 'weekend' : ''}`}
                                    />
                                ))}
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="wizyty-layer">
                        {wizyty.map((wizyta) => {
                            const dzienIndex = dni.findIndex(
                                (d) => d.format('YYYY-MM-DD') === wizyta.data
                            );
                            if (dzienIndex === -1) return null;

                            const [hStart, mStart] = wizyta.godzinaStart.split(':').map(Number);
                            const [hEnd, mEnd] = wizyta.godzinaKoniec.split(':').map(Number);

                            const startMin = (hStart - 8 + HEADER_ROWS_COUNT) * 60 + mStart;
                            const endMin = (hEnd - 8 + HEADER_ROWS_COUNT) * 60 + mEnd;
                            const top = startMin * PIXELS_PER_MINUTE;
                            const height = (endMin - startMin) * PIXELS_PER_MINUTE;
                            const left = 80 + dzienIndex * 100;
                            const width = 100;

                            return (
                                <div
                                    key={wizyta.id}
                                    className="wizyta-blok"
                                    style={{ top, height, left, width }}
                                    onClick={() => openModal(wizyta)}
                                >
                                    {searchType === "pacjent" ? "Lekarz" : "Pacjent"}:<br />
                                    {wizyta.osoba}<br />
                                    {wizyta.godzinaStart} – {wizyta.godzinaKoniec}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Modal
                title="Wizyta"
                visible={!!selectedEvent}
                onCancel={closeModal}
                footer={
                    <Space>
                        {selectedEvent && (
                            <Link to={`/wizyty/${selectedEvent.id}`}>
                                <Button type="primary">Szczegóły wizyty</Button>
                            </Link>
                        )}
                        <Button onClick={closeModal}>Zamknij</Button>
                    </Space>
                }
            >
                {selectedEvent && (
                    <>
                        <p><strong>{searchType === "pacjent" ? "Lekarz" : "Pacjent"}:</strong> {selectedEvent.osoba}</p>
                        <p><strong>Data:</strong> {selectedEvent.data}</p>
                        <p><strong>Godzina:</strong> {selectedEvent.godzinaStart} – {selectedEvent.godzinaKoniec}</p>
                        <p><strong>Opis:</strong> {selectedEvent.opis}</p>
                    </>
                )}

            </Modal>
        </div>
    );
}

export default Kalendarz;