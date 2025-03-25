/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react';
import { Button, Form, Input, Layout } from 'antd';
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from 'react';

// eslint-disable-next-line react/prop-types
function EditPatient() {

    const navigateTo = useNavigate();
    const [patient, setPatient] = useState();

    useEffect(() => {
        getPatient();
    }, []);

    const { id } = useParams(); 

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
        : patient;



    async function onFinish(values) {
        var url = `https://localhost:7098/adres`.concat("?ulica=", values["ulica"], "&nrDomu=", values["nrdomu"], "&nrMieszkania=", values["nrmieszkania"], "&miejscowosc=", values["miejscowosc"]);

        var response = await fetch(url, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=utf-8" }
        });
        if (response.ok) {
            const adres = await response.json()
            console.log(adres)
            response = await fetch(`https://localhost:7098/api/pacjent`, {
                method: 'POST',
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({
                    "email": values["email"],
                    "haslo": values["password"],
                    "imie": values["name"],
                    "nazwisko": values["surname"],
                    "pesel": values["pesel"],
                    "telefon": values["phone"],
                    "adresId": adres["id"]
                })
            });

            if (response.ok) {
                const pacjent = await response.json()
                console.log(pacjent)
                navigateTo("/pacjenci/" + pacjent["id"]);
            } else {
                await fetch(`https://localhost:7098/adres` + "/" + adres["id"], {
                    method: 'DELETE',

                })
                console.log("Patient was not created.")
            }

        } else {

            console.log("Adress was not created.")
        }

    };


    return (<div >
        <p><label><b>Edytuj dane klienta</b></label></p>
        <p><label className="editing-label">Email</label></p>
        <p><Input value={contents.email} className="editing-input" name="email"></Input></p>

        <p><label className="editing-label">Imie</label></p>
        <p>   <Input value={contents.imie} className="editing-input" name="imie" ></Input></p>
        <p><label className="editing-label">Nazwisko</label></p>
        <p><Input value={contents.nazwisko} className="editing-input" name="nazwisko"></Input></p>
        <p><label className="editing-label">Telefon</label></p>
         <p> <Input value={contents.telefon} className="editing-input" name="telefon"></Input></p>
        <p><Button className="editing-button">Edytuj dane klienta</Button></p>
        <p><label className="editing-label">Ulica</label> </p>
        <p><Input className="editing-input" value={contents["adres"] && contents["adres"]["ulica"] ? contents["adres"]["ulica"] : ''} /> </p>
        <p><label className="editing-label">Nr domu</label></p>
        <p><Input className="editing-input" value={contents["adres"] && contents["adres"]["nrDomu"] ? contents["adres"]["nrDomu"] : ''} /> </p>
        <p><label className="editing-label">Nr mieszkania</label></p>
        <p><Input className="editing-input" value={contents["adres"] && contents["adres"]["nrMieszkania"] ? contents["adres"]["nrMieszkania"] : ''} /> </p>
        <p><label className="editing-label">Miejscowosc</label></p>
        <p><Input className="editing-input" value={contents["adres"] && contents["adres"]["miejscowosc"] ? contents["adres"]["miejscowosc"] : ''} /> </p>
        <Button className="editing-button">Edytuj dane kontaktowe</Button>
    </div>
    );
}

export default EditPatient;