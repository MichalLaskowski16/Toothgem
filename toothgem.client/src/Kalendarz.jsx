import React, { useState, useRef, useEffect } from 'react';
import { DatePicker, Modal, Button } from 'antd';
import dayjs from 'dayjs';
import './index.css';

const PIXELS_PER_MINUTE = 1;

const generateGodziny = () => {
    const godziny = [];
    for (let h = 8; h <= 19; h++) {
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
    const [date, setDate] = useState(dayjs('2025-04-01'));
    const [wizyty, setWizyty] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const gridRef = useRef(null);

    const year = date.year();
    const month = date.month() + 1;
    const dni = getDaysInMonth(year, month);
    const godziny = generateGodziny();

    const openModal = (event) => setSelectedEvent(event);
    const closeModal = () => setSelectedEvent(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("https://localhost:7098/api/wizyta");
                if (response.ok) {
                    const data = await response.json();

                    const mapped = data.map(wizyta => ({
                        id: wizyta.id,
                        data: wizyta.data.split('T')[0],
                        godzinaStart: wizyta.godzinaOd.substring(0, 5),
                        godzinaKoniec: wizyta.godzinaDo.substring(0, 5),
                        pacjent: `${wizyta.pacjent.imie} ${wizyta.pacjent.nazwisko}`,
                        opis: wizyta.opis
                    }));

                    console.log("🩺 Mapped wizyty:", mapped);

                    setWizyty(mapped);
                } else {
                    console.error("Błąd wczytywania wizyt");
                }
            } catch (err) {
                console.error("Błąd połączenia z API:", err);
            }
        }

        fetchData();
    }, []);

    return (
        <div className="kalendarz-container">
            {wizyty.length > 0 && (
                <div style={{ marginBottom: 12, padding: 8, background: "#f0f0f0", borderRadius: 4 }}>
                    <strong>🔍 Pierwsza wizyta (debug):</strong><br />
                    ID: {wizyty[0].id}<br />
                    Pacjent: {wizyty[0].pacjent}<br />
                    Data: {wizyty[0].data}<br />
                    Godzina: {wizyty[0].godzinaStart} – {wizyty[0].godzinaKoniec}<br />
                    Opis: {wizyty[0].opis}
                </div>
            )}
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

                            const startMin = (hStart - 8) * 60 + mStart;
                            const endMin = (hEnd - 8) * 60 + mEnd;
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
                                    {wizyta.pacjent}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Modal
                title="Szczegóły wizyty"
                open={!!selectedEvent}
                onCancel={closeModal}
                footer={<Button onClick={closeModal}>Zamknij</Button>}
            >
                {selectedEvent && (
                    <>
                        <p><strong>Pacjent:</strong> {selectedEvent.pacjent}</p>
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