export async function fetchPacjentById(id) {
  console.log(`Pobieranie pacjenta of ID: ${id}`);
  const res = await fetch(`https://localhost:7098/api/pacjent/${id}`);
  if (!res.ok) throw new Error("Nie udało się pobrać pacjenta");
  return await res.json();
}

export async function fetchPracownikById(id) {
  console.log(`Pobieranie pracownika of ID: ${id}`);
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`);
  if (!res.ok) throw new Error("Nie udało się pobrać pracownika");
  return await res.json();
}

export async function fetchReceptaById(id) {
  const res = await fetch(`https://localhost:7098/api/recepta/${id}`);
  if (!res.ok) throw new Error(`Nie udało się pobrać recepty o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}
export async function fetchSpecjalizacjaById(id){
  const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`);
  if (!res.ok) throw new Error('Nie udało się pobrać  specjalizacji');
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchAdresById(id){
  const res = await fetch(`https://localhost:7098/api/adres/${id}`);
  if (!res.ok) throw new Error(`Nie udało się pobrać adresu o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchLekarzById(id) {
  const res = await fetch(`https://localhost:7098/api/pracownik/lekarze/${id}`);
  if(!res.ok) throw new Error(`Nie udało się pobrać lekarza o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchRolasById(id){
  const res = await fetch(`https://localhost:7098/api/rola/${id}`);
  if (!res.ok) throw new Error(`Nie udało się pobrać roli o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchRolas(){
  const res = await fetch('https://localhost:7098/api/rola');
  if (!res.ok) throw new Error('Nie udało się pobrać listy ról');
  return await res.json();
}

export async function fetchAddresses(){
  const res = await fetch('https://localhost:7098/api/adres');
  if (!res.ok) throw new Error('Nie udało się pobrać listy adresów');
  return await res.json();
}

export async function fetchReceptas() {
  const res = await fetch('https://localhost:7098/api/recepta');
  if (!res.ok) throw new Error('Nie udało się pobrać listy recept');
  return await res.json();
}



export async function fetchZwolnienies() {
    
  const res = await fetch('https://localhost:7098/api/zwolnienie');
  if (!res.ok) throw new Error('Nie udało się pobrać listy zwolnień');
  return await res.json();
    
};

export async function fetchZwolnienieById(id) {
  const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`);
  if (!res.ok) throw new Error(`Nie udało się pobrać zwolnienia o id ${id}`);
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}

export async function fetchPacjents() {
    
  const res = await fetch('https://localhost:7098/api/pacjent');
  if (!res.ok) throw new Error('Nie udało się pobrać listy pacjentów');
  return await res.json();
    
};

export async function fetchPracowniks() {
    
  const res = await fetch('https://localhost:7098/api/pracownik');
  if (!res.ok) throw new Error('Nie udało się pobrać listy pracowników');
  return await res.json();
    
};

export async function fetchLekarzes(){
  const res = await fetch('https://localhost:7098/api/pracownik/lekarze');
  if (!res.ok) throw new Error('Nie udało się pobrać listy lekarzy');
  return await res.json();
}

export async function fetchSpecjalizacjes(){
  const res = await fetch('https://localhost:7098/api/specjalizacje');
  if (!res.ok) throw new Error('Nie udało się pobrać listy specjalizacji');
  return await res.json();

}

export async function addSpecjalizacjaToLekarz(lekarzId, specjalizacjaId) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ specjalizacjaId})
  });
  if(!res.ok) throw new Error("Nie udało się przypisać specjalizacji");
  return await res.json();
}

export async function removeSpecjalizacjaFromLekarz(lekarzId, specjalizacjaId) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje/${specjalizacjaId}`, {
    method: 'DELETE'
  });
  if(!res.ok) throw new Error('Nie udało się usunąć specjalizacji');
  return await res.json();
}

export async function updateLekarz(id, data) {
  const res = await fetch(`https://localhost:7098/api/pracownik/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if(!res.ok) throw new Error('Nie udało się zaktualizować lekarza');

  return await res.json();
}

export async function updateAdres(id, ulica, nrDomu, nrMieszkania, miejscowosc) {
  const res = await fetch(`https://localhost:7098/adres/${id}?ulica=${ulica}&nrDomu=${nrDomu}&nrMieszkania=${nrMieszkania}&miejscowosc=${miejscowosc}`, {
    method: "PUT"
  });

  if (!res.ok) {
    throw new Error("Nie udało się zaktualizować adresu");
  }

  return await res.json();
}