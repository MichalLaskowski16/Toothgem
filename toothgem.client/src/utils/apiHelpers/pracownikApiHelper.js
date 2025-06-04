export async function getPracowniks() {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać pracowników, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("getPracowniks error:", error);
    throw new Error(`Nie udało się pobrać pracowników, ${error.message}`);
  }
  
}

export async function createPracownik(pracownikRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "email": pracownikRequestDto.email,
        "haslo": pracownikRequestDto.haslo,
        "imie": pracownikRequestDto.imie,
        "nazwisko": pracownikRequestDto.nazwisko,
        "pesel": pracownikRequestDto.pesel,
        "telefon": pracownikRequestDto.telefon,
        "zarobki": pracownikRequestDto.zarobki,
        "adresid": pracownikRequestDto.adresid,
        "rolaid": pracownikRequestDto.rolaid,
        "specjalizacjaids": pracownikRequestDto.specjalizacjaids,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowego pracownika, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createPracownik error:", error);
    throw new Error(`Nie udało się stworzyć nowego pracownika, ${error.message}`);
  }
  
}

export async function getPracownikById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać pracownika o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    console.log(data);
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getPracownikById error:", error);
    throw new Error(`Nie udało się pobrać pracownika o id: ${id}, ${error.message}`);
  }
  
}

export async function updatePracownikById(id, pracownikRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "email": pracownikRequestDto.email,
        "haslo": pracownikRequestDto.haslo,
        "imie": pracownikRequestDto.imie,
        "nazwisko": pracownikRequestDto.nazwisko,
        "pesel": pracownikRequestDto.pesel,
        "telefon": pracownikRequestDto.telefon,
        "zarobki": pracownikRequestDto.zarobki,
        "adresid": pracownikRequestDto.adresid,
        "rolaid": pracownikRequestDto.rolaid,
        "specjalizacjaids": pracownikRequestDto.specjalizacjaids,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować pracownika o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  }catch(error) {
    console.error("updatePracownikById error:", error);
    throw new Error(`Nie udało się zaktualizować pracownika o id: ${id}, ${error.message}`);
  }
  
}

export async function deletePracownikById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik/${id}`, {
      method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć pracownika o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("deletePracownikById error:", error);
    throw new Error(`Nie udało się usunąć pracownika o id: ${id}, ${error.message}`);
  }
}

export async function getPracownikByIdAndVisitDate(id, todayDate) {
  try {
    const url = new URL(`https://localhost:7098/api/pracownik/${id}/wizyty`);
    url.searchParams.set("data", todayDate);
    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
    });

    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać wizyt pracownika o id: ${id} dla daty: ${todayDate}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return data;
  } catch(error) {
    console.error("getPracownikByIdAndVisitDate error:", error);
    throw new Error(`Nie udało się pobrać wizyt pracownika o id: ${id}, ${error.message}`);
  }
}

export async function getLekarze() {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik/lekarze`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać lekarzy, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("getLekarze error:", error);
    throw new Error(`Nie udało się pobrać lekarzy, ${error.message}`);
  }
  
}

export async function getLekarzById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/pracownik/lekarze/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać lekarza o id ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getLekarzById error:", error);
    throw new Error(`Nie udało się pobrać lekarza o id: ${id}, ${error.message}`);
  }
}

export async function deleteLekarzById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/pracownik/lekarze/${id}`, {
      method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć lekarza o id ${id}, ErrorMessage: ${errorMessage}`);
    } 
    console.log(res.text);
    return await res.text;
  } catch(error){
    console.error(`deleteLekarzById error: ${error}`);
    throw new Error(`Nie udało się usunąć lekarza o id: ${id}, ${error.message}`);
  }
  
}

export async function addSpecjalizacjaToLekarz(lekarzId, specjalizacjaId) {
  try{
    const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ specjalizacjaId})
    });
    console.log(`lekarzId: ${lekarzId}, specjalizacjaId: ${specjalizacjaId}`);
    if(!res.ok) { 
      const errorMessage = await res.text();
      throw new Error(`Nie udało się przypisać specjalizacji od id: ${specjalizacjaId} u lekarza o id: ${lekarzId}, ErrorMessage: ${errorMessage}`);
    }
    
    return await res.json();
  } catch(error) {
    console.error("addSpecjalizacjaToLekarz error:", error);
    throw new Error(`Nie udało się przypisać specjalizacji od id: ${specjalizacjaId} u lekarza o id: ${lekarzId}, ${error.message}`);
  }
}
  

export async function removeSpecjalizacjaFromLekarz(lekarzId, specjalizacjaId) {
  try {
    const res = await fetch(`https://localhost:7098/api/pracownik/${lekarzId}/specjalizacje/${specjalizacjaId}`, {
      method: 'DELETE'
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć specjalizacji o id: ${specjalizacjaId} u lekarza o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("removeSpecjalizacjaFromLekarz error:", error);
    throw new Error(`Nie udało się usunąć specjalizacji od id: ${specjalizacjaId} u lekarza o id: ${lekarzId}, ${error.message}`);
  }
  
}