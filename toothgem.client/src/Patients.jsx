
import { useEffect, useState } from 'react';


function Patients() {
    const [patients, setPatients] = useState();

    useEffect(() => {
        getPatients();
    }, []);

    async function getPatients() {
        const response = await fetch('https://localhost:7098/api/pacjent');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setPatients(data);
        }
    }

    /*
    async function getPatientsById(identity) {
        const response = await fetch('https://localhost:7098/api/pacjent/' + identity);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        }
    }
    */
    //const handleClick = (e) => getPatientsById(e.target.textContent);
    const contents = patients === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details.</em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Email</th>
                    <th>Imiê</th>
                    <th>Nazwisko</th>
                    <th>Pesel</th>
                    <th>Telefon</th>
                    <th>Ulica</th>
                    <th>Nr domu</th>
                    <th>Nr mieszkania</th>
                    <th>Miejscowoœæ</th>
                </tr>
            </thead>
            <tbody>
                {patients.map(p =>
                    <tr key={p.id}>
                        <td> <button onClick={(e) => console.log(e.target)}>{p.id}</button></td>
                        <td>{p.email}</td>
                        <td>{p.imie}</td>
                        <td>{p.nazwisko}</td>
                        <td>{p.pesel}</td>
                        <td>{p.telefon}</td>
                        <td>{p.adres.ulica}</td>
                        <td>{p.adres.nrDomu}</td>
                        <td>{p.adres.nrMieszkania}</td>
                        <td>{p.adres.miejscowosc}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    return (
        <div>
            <h1 id="tableLabel">Lista pacjentów</h1>
            <p>This component demonstrates fetching data from the server.</p>
            {contents}
        </div>
    );
}

export default Patients;