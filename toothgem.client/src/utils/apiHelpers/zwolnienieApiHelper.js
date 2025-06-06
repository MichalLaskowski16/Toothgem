export async function getZwolnienie() {
  try{
    const res = await fetch(`https://localhost:7098/api/zwolnienie`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać zwolnień, ErrorMessage: ${errorMessage}`);
    } 
    return res.json();
  } catch(error) {
    console.error("getZwolnienieById error:", error);
    throw new Error(`Nie udało się pobrać zwolnień: ${error.message}`);
  }
}

export async function createZwolnienie(zwolnienieRequestDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/zabieg`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "datawystawienia": zwolnienieRequestDto.datawystawienia,
        "dataod": zwolnienieRequestDto.dataod,
        "datado": zwolnienieRequestDto.datado,
        "opis": zwolnienieRequestDto.opis,
        "pacjentid": zwolnienieRequestDto.pacjentid,
        "pracownikid": zwolnienieRequestDto.pracownikid,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowego zwolnienia, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createZwolnienieById error:", error);
    throw new Error(`Nie udało się stworzyć noweg zwolnienia: ${error.message}`);
  }
}

export async function getZwolnienieById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać zwolnienia o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getZwolnienieById error:", error);
    throw new Error(`Nie udało się pobrać zwolnienia: ${error.message}`);
  }
}

export async function updateZwolnienieById(id, zwolnienieRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "dataWystawienia": zwolnienieRequestDto.dataWystawienia,
        "dataOd": zwolnienieRequestDto.dataOd,
        "dataDo": zwolnienieRequestDto.dataDo,
        "opis": zwolnienieRequestDto.opis,
        "pacjentid": zwolnienieRequestDto.pacjentid,
        "pracownikid": zwolnienieRequestDto.pracownikid,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować zwolnienia o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updateZwolnienieById error:", error);
    throw new Error(`Nie udało się zaktualizować zwolnienia: ${error.message}`);
  }
}

export async function deleteZwolnienieById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/zwolnienie/${id}`, {
    method: "DELETE",
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć zwolnienia o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.status;
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.log("deleteZwolnienieById error:", error);
    throw new Error(`Nie udało się usunąć zwolnienia: ${error.message}`);
  }
  
}