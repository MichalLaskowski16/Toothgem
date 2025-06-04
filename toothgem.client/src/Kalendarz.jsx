import React, { useState, useRef, useEffect } from 'react';
import { DatePicker, Modal, Button, Form, Select, Radio, message, Space } from 'antd';
import dayjs from 'dayjs';
import './index.css';
import { IoMdAdd } from "react-icons/io";
import { Link } from 'react-router-dom';

const PIXELS_PER_MINUTE = 80/60;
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
    const [godzinyPracy, setGodzinyPracy] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [czyPokazacCzasPracy, setCzyPokazacCzasPracy] = useState(false);
    const [aktywnyLekarzId, setAktywnyLekarzId] = useState(null);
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
                const [pacRes, lekRes, godzPracRes] = await Promise.all([
                    fetch("https://localhost:7098/api/pacjent"),
                    fetch("https://localhost:7098/api/pracownik"),
                    fetch("https://localhost:7098/api/czasPracy")
                ]);
                const pacData = await pacRes.json();
                const lekData = await lekRes.json();
                const godzPracData = await godzPracRes.json();
                setPacjenci(pacData);
                setLekarze(lekData.results);
                setGodzinyPracy(godzPracData);
            } catch (err) {
                message.error("Nie udało się załadować danych użytkowników lub godzin pracy");
            }
        }
        fetchUsers();
    }, []);

    async function fetchFilteredAppointments() {
        if (!selectedId || !searchType) return;

        setIsLoading(true);
        setCzyPokazacCzasPracy(searchType === "lekarz");
        const base = searchType === "pacjent" ? "pacjent" : "pracownik";
        const url = `https://localhost:7098/api/${base}/${selectedId}`;

        try {
            const response = await fetch(url);
            const data = await response.json();
            const wizytyApi = data.wizyty || [];
            const mapped = wizytyApi.map(wizyta => ({
                id: wizyta.id,
                data: wizyta.data.split("T")[0],
                godzinaStart: wizyta.godzinaOd.substring(0, 5),
                godzinaKoniec: wizyta.godzinaDo.substring(0, 5),
                opis: wizyta.opis,
                osoba: searchType === "pacjent"
                    ? `${wizyta.pracownik?.imie || 'ID'} ${wizyta.pracownik?.nazwisko || wizyta.pracownikId}`
                    : `${wizyta.pacjent?.imie || 'ID'} ${wizyta.pacjent?.nazwisko || wizyta.pacjentId}`
            }));
            setWizyty(mapped);
            if (searchType === "lekarz") {
                setAktywnyLekarzId(selectedId);
                setCzyPokazacCzasPracy(true);
            } else {
                setAktywnyLekarzId(null);
                setCzyPokazacCzasPracy(false);
            }
        } catch (err) {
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
                            setCzyPokazacCzasPracy(false);
                            setAktywnyLekarzId(null);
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
                    <Button type="primary" onClick={fetchFilteredAppointments} disabled={!selectedId} loading={isLoading}>
                        Wyszukaj
                    </Button>
                </Form.Item>

                <Form.Item>
                    <Space>
                        <Link to={"/wizyty/nowy"}>
                            <Button type="primary" icon={<IoMdAdd />}>Dodaj wizytę</Button>
                        </Link>
                        <Button onClick={() => window.location.href = "https://localhost:56559/wizyty"}>Widok listy</Button>
                    </Space>
                </Form.Item>
            </Form>

            <DatePicker
                allowClear={false}
                picker="month"
                value={date}
                onChange={(val) => setDate(val)}
                format="MMMM YYYY"
                style={{ marginBottom: 16 }}
            />

            <div className="kalendarz-scroll-wrapper">
                <div className="kalendarz-wrapper-scrollable">
                    <div className="kalendarz-grid" style={{ gridTemplateColumns: `80px repeat(${dni.length}, 100px)` }} ref={gridRef}>
                        <div className="header-cell" />
                        {dni.map((d) => {
                            let godzinyNaDzien = null;
                            const isLekarzZCzasem = czyPokazacCzasPracy && aktywnyLekarzId;

                            if (isLekarzZCzasem) {
                                godzinyNaDzien = godzinyPracy.find(g =>
                                    g.pracownikId === aktywnyLekarzId &&
                                    g.data.split("T")[0] === d.format("YYYY-MM-DD")
                                );
                            }

                            const czasOd = godzinyNaDzien?.czasOd?.slice(0, 5);
                            const czasDo = godzinyNaDzien?.czasDo?.slice(0, 5);
                            const isWeekend = [6, 0].includes(d.day());
                            const hasCzasPracy = czasOd && czasDo;

                            return (
                                <div
                                    key={d.format('YYYY-MM-DD')}
                                    className={`header-cell ${isWeekend ? 'weekend' : ''}`}
                                >
                                    <div className="header-cell-content" style={{ justifyContent: isLekarzZCzasem ? 'space-between' : 'center' }}>
                                        <div className="header-date">{d.format('dd')} {d.format('DD.MM')}</div>
                                        {isLekarzZCzasem && (
                                            <div className={`workhours-box ${!hasCzasPracy ? 'empty' : ''}`}>
                                                <div className="workhours-label">Czas pracy:</div>
                                                <div className="workhours-time">{hasCzasPracy ? `${czasOd} – ${czasDo}` : 'Brak'}</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                        {godziny.map((godzina) => (
                            <React.Fragment key={godzina}>
                                <div className="hour-cell">{godzina}</div>
                                {dni.map((d) => (
                                    <div key={`${d.format('YYYY-MM-DD')}-${godzina}`} className={`cell ${[6, 0].includes(d.day()) ? 'weekend' : ''}`} />
                                ))}
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="godziny-pracy-layer">
                        {czyPokazacCzasPracy && aktywnyLekarzId &&
                            dni.map((d, dzienIndex) => {
                                const godzinyNaDzien = godzinyPracy.find(g =>
                                    g.pracownikId === aktywnyLekarzId &&
                                    g.data.split("T")[0] === d.format("YYYY-MM-DD")
                                );
                                if (!godzinyNaDzien) return null;

                                const [hStart, mStart] = godzinyNaDzien.czasOd.split(":").map(Number);
                                const [hEnd, mEnd] = godzinyNaDzien.czasDo.split(":").map(Number);
                                const startMin = (hStart - START_HOUR + HEADER_ROWS_COUNT) * 60 + mStart;
                                const endMin = (hEnd - START_HOUR + HEADER_ROWS_COUNT) * 60 + mEnd;
                                const top = startMin * PIXELS_PER_MINUTE;
                                const height = (endMin - startMin) * PIXELS_PER_MINUTE;
                                const left = 80 + dzienIndex * 100;
                                const width = 100;

                                return (
                                    <div
                                        key={`godziny-${d.format('YYYY-MM-DD')}`}
                                        className="godziny-pracy-blok"
                                        style={{ top, height, left, width }}
                                    />
                                );
                            })}
                    </div>


                    <div className="wizyty-layer">
                        {wizyty.map((wizyta) => {
                            const dzienIndex = dni.findIndex(d => d.format('YYYY-MM-DD') === wizyta.data);
                            if (dzienIndex === -1) return null;
                            const [hStart, mStart] = wizyta.godzinaStart.split(':').map(Number);
                            const [hEnd, mEnd] = wizyta.godzinaKoniec.split(':').map(Number);
                            const startMin = (hStart - 8 + HEADER_ROWS_COUNT) * 60 + mStart;
                            const endMin = (hEnd - 8 + HEADER_ROWS_COUNT) * 60 + mEnd;
                            const top = startMin * PIXELS_PER_MINUTE;
                            const height = (endMin - startMin) * PIXELS_PER_MINUTE;
                            const left = 87 + dzienIndex * 100;
                            const width = 88;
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
