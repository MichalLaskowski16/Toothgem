import React, { useEffect, useState } from 'react';
import { message } from 'antd';
import dayjs from 'dayjs';
import './index.css';

const START_HOUR = 8;
const END_HOUR = 19;
const PIXELS_PER_MINUTE = 1;

function generateGodziny() {
  const godziny = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    godziny.push(`${h.toString().padStart(2, '0')}:00`);
  }
  return godziny;
}

function DzienKalendarzLekarza({ lekarzId }) {
  const [wizyty, setWizyty] = useState([]);

  const today = dayjs().format('YYYY-MM-DD');
  const godziny = generateGodziny();

  useEffect(() => {
    async function fetchWizyty() {
      try {
        const res = await fetch(`https://localhost:7098/api/pracownik/lekarze/${lekarzId}`);
        const data = await res.json();
        const dzisiejsze = (data?.wizyty || []).filter(w =>
          w.data.startsWith(today)
        ).map(w => ({
          id: w.id,
          godzinaStart: w.godzinaOd.substring(0, 5),
          godzinaKoniec: w.godzinaDo.substring(0, 5),
          opis: w.opis,
          pacjent: `${w.pacjent?.imie || ''} ${w.pacjent?.nazwisko || ''}`
        }));
        setWizyty(dzisiejsze);
      } catch (err) {
        message.error("Błąd pobierania wizyt");
      }
    }

    fetchWizyty();
  }, [lekarzId]);

  return (
    <div className="kalendarz-container">
      <h3 style={{ textAlign: 'center' }}>{dayjs().format('dddd, DD MMMM YYYY')}</h3>
      <div className="lekarz-kalendarz-wrapper">
        <div
          className="lekarz-kalendarz-grid"
          style={{ gridTemplateColumns: '80px 1fr' }}
        >
          {godziny.map(godzina => (
            <React.Fragment key={godzina}>
              <div className="lekarz-hour-cell">{godzina}</div>
              <div className="lekarz-cell" />
            </React.Fragment>
          ))}
        </div>

        <div className="lekarz-wizyty-layer">
          {wizyty.map(wizyta => {
            const [hStart, mStart] = wizyta.godzinaStart.split(':').map(Number);
            const [hEnd, mEnd] = wizyta.godzinaKoniec.split(':').map(Number);

            const startMin = (hStart - START_HOUR) * 60 + mStart;
            const endMin = (hEnd - START_HOUR) * 60 + mEnd;

            const top = startMin * PIXELS_PER_MINUTE;
            const height = (endMin - startMin) * PIXELS_PER_MINUTE;

            return (
              <div
                key={wizyta.id}
                className="wizyta-blok"
                style={{ top, height, left: 80, width: 'calc(100% - 80px)' }}
              >
                🧑 {wizyta.pacjent}<br />
                🕒 {wizyta.godzinaStart}–{wizyta.godzinaKoniec}<br />
                📝 {wizyta.opis}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DzienKalendarzLekarza;
