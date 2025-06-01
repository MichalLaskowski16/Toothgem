export async function getPacjents(){
  try{
    const res = await fetch(`https://localhost:7098/api/pacjent`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error('Nie udało się pobrać pacjentów');
    } 
    return await res.json();
  } catch(error) {
    console.error("getPacjents error:", error);
    throw new Error(`Nie udało się pobrać pacjentów, ${error.message}`);
  }
  
}

export async function createPacjent(pacjentRequestDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/pacjent`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "email": pacjentRequestDto.email,
        "haslo": pacjentRequestDto.haslo,
        "imie": pacjentRequestDto.imie,
        "nazwisko": pacjentRequestDto.nazwisko,
        "pesel": pacjentRequestDto.pesel,
        "telefon": pacjentRequestDto.telefon,
        "adresId": pacjentRequestDto.adresId
        })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowego pacjenta, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createPacjent error:", error);
    throw new Error(`Nie udało się dodać nowego pacjenta, ${error.message}`);
  }
  
}

export async function updatePacjent(id, pacjentRequestDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/pacjent/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "email": pacjentRequestDto.email,
        "haslo": pacjentRequestDto.haslo,
        "imie": pacjentRequestDto.imie,
        "nazwisko": pacjentRequestDto.nazwisko,
        "pesel": pacjentRequestDto.pesel,
        "telefon": pacjentRequestDto.telefon,
        "adresId": pacjentRequestDto.adresId
        })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować pacjenta o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updatePacjent error:", error);
    throw new Error(`Nie udało się zaktualizować pacjenta o id: ${id}, ${error.message}`);
  }
  
}

export async function getPacjentListPaginated(pageNumber, pageSize) {
  try {
    const res = await fetch(`https://localhost:7098/api/pacjent?pageNumer=${pageNumber}&pageSize=${pageSize}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać listy pacjentów, ErrorMessage: ${errorMessage}`);
      
    }
    return await res.json();
  } catch(error) {
    console.error("getPacjentListPaginated error:", error);
    throw new Error(`Nie udało się pobrać listy pacjentów, ${error.message}`);
  }
  
}

export async function getPacjentById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/pacjent/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać pacjenta o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getPacjentById error:", error);
    throw new Error(`Nie udało się pobrać pacjenta o id: ${id}, ${error.message}`);
  }
  
}

export async function deletePacjentById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/pacjent/${id}`, {
      method: "DELETE"
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć pacjenta o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deletePacjentById error:", error);
    throw new Error(`Nie udało się usunąć pacjenta o id: ${id}, ${error.message}`);
  }
  
}

export async function getPacjentByIdAndVisitDate(id, data){
  try {
    const url = new URL(`https://localhost:7098/api/pacjent/${id}/wizyty`);
    url.searchParams.set("data", data);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
    });

    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać wizyt pacjenta o id: ${id} dla daty: ${data}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getPacjentByIdAndVisitDate error:", error);
    throw new Error(`Nie udało się pobrać wizyt pacjenta o id: ${id} dla daty: ${data}, ${error.message}`);
  }
  
}
