import React, { useEffect, useState } from 'react';
import { message } from 'antd';
import dayjs from 'dayjs';
import './index.css';
import { getPracownikByIdAndVisitDate} from './utils/apiHelpers/pracownikApiHelper.js';
import { getPacjents } from './utils/apiHelpers/pacjentApiHelper.js';
import { getCzasPracyByPracownikIdAndDate } from './utils/apiHelpers/czasPracyApiHelper.js';

const START_HOUR = 8;
const END_HOUR = 19;
const PIXELS_PER_MINUTE = 40/60;

function generateGodziny() {
  const godziny = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    godziny.push(`${h.toString().padStart(2, '0')}:00`);
  }
  return godziny;
}

function DzienKalendarzLekarza({ lekarzId }) {
  const [wizyty, setWizyty] = useState([]);
  const [czasOd, setCzasOd] = useState(null);
  const [czasDo, setCzasDo] = useState(null);


  const today = dayjs().format('YYYY-MM-DD');
  const godziny = generateGodziny();
  
  

  useEffect(() => {
    async function fetchWizyty() {
      try {
        const data = await getPracownikByIdAndVisitDate(lekarzId, today);
        const pacjenci = await getPacjents();
        
        const pacjentMap = new Map(pacjenci.map(p => [p.id, p]));

        const dzisiejsze = data.filter(w =>
          w.data.startsWith(today)
        ).map(w => {
          const pacjent = pacjentMap.get(w.pacjentId);
          return {
          id: w.id,
          godzinaStart: w.godzinaOd.substring(0, 5),
          godzinaKoniec: w.godzinaDo.substring(0, 5),
          opis: w.opis,
          pacjent: pacjent ? `${pacjent.imie} ${pacjent.nazwisko}` : "Nieznany pacjent"
          };
        });

        
        setWizyty(dzisiejsze);
        
      } catch (err) {
        message.error("Błąd pobierania wizyt");
      }
    }

    async function fetchGodzinyPracy() {
      try {
        const czasPracy = await getCzasPracyByPracownikIdAndDate(lekarzId, today);
        console.log(czasPracy);
        setCzasOd(czasPracy?.czasOd?.substring(0,5) || null);
        setCzasDo(czasPracy?.czasDo?.substring(0,5) || null);
        console.log(`Czas od ${czasOd}, Czas do ${czasDo}`);
      } catch(error) {
        setCzasOd(null);
        setCzasDo(null);
      }
              
    }

    fetchGodzinyPracy();
    fetchWizyty();
  }, [lekarzId]);

  return (
    <div className="kalendarz-container">
      <h3 style={{ textAlign: 'center' }}>{dayjs().format('dddd, DD MMMM YYYY')}</h3>
      <h4 style={{ textAlign: 'center', marginTop:4 }}>{czasOd && czasDo ? `Godzina rozpoczęcia: ${czasOd}, Godzina zakończenia: ${czasDo}` : 'Brak wpisanych godzin pracy'}</h4>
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
                className="lekarz-wizyta-blok"
                style={{ top, height, left: 80, width: 'calc(100% - 80px)' }}
              >
                🧑 {wizyta.pacjent} <br />
                🕒 {wizyta.godzinaStart}–{wizyta.godzinaKoniec}<br />
                
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DzienKalendarzLekarza;
