
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';


// eslint-disable-next-line react/prop-types
function Patients() {
    const [patient, setPatient] = useState();
    const { id } = useParams(); 

    useEffect(() => {
        getPatient();
    }, []);

    async function getPatient() {
        var url = `https://localhost:7098/api/pacjent/${id}`;
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            setPatient(data);
        }
    }


    const contents = patient === undefined
        ? <p><em>Loading....</em></p>
        :  patient["email"] ;
    return (
        <div>

            {contents}
        </div>
    );
}

export default Patients;