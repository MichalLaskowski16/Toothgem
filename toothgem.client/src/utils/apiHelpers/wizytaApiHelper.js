export async function getWizyty(){
  try{
    const res = await fetch(`https://localhost:7098/api/wizyta`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać wizyt, ErrorMessage: ${errorMessage}`);
    } 
    return res.json();
  } catch(error) {
    console.error("getWizyty error:", error);
    throw new Error(`Nie udało się pobrać wizyt: ${error.message}`);
  }
}

export async function createWizyta(wizytaRequestDto){
  try{
    const res = await fetch(`https://localhost:7098/api/wizyta`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "data": wizytaRequestDto.data,
        "godzinaod": wizytaRequestDto.godzinaod,
        "godzinado": wizytaRequestDto.godzinado,
        "pacjentid": wizytaRequestDto.pacjentid,
        "pracownikid": wizytaRequestDto.pracownikid,
        "placowkaid": wizytaRequestDto.placowkaid,
        "status": wizytaRequestDto.status,
        "opis": wizytaRequestDto.opis
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowej wizyty, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createWizyty error:", error);
    throw new Error(`Nie udało się stworzyć nowej wizyty: ${error.message}`);
  }
}

export async function getWizytaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/wizyta/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać wizyty o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getWizytaById error:", error);
    throw new Error(`Nie udało się pobrać wizyty po id: ${error.message}`);
  }
}

export async function deleteWizytaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/wizyta/${id}`, {
      method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć wizyty o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error){
    console.error("deleteWizytaById error:", error);
    throw new Error(`Nie udało się usunąć wizyty po id: ${error.message}`);
  }
}

export async function updateWizytaById(id, wizytaRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/wizyta/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "data": wizytaRequestDto.data,
        "godzinaod": wizytaRequestDto.godzinaod,
        "godzinado": wizytaRequestDto.godzinado,
        "pacjentid": wizytaRequestDto.pacjentid,
        "pracownikid": wizytaRequestDto.pracownikid,
        "placowkaid": wizytaRequestDto.placowkaid,
        "status": wizytaRequestDto.status,
        "opis": wizytaRequestDto.opis
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować wizyty o id: ${id}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updateWizytaById error:", error);
    throw new Error(`Nie udało się zaktualizować wizyty po id: ${error.message}`);
  }
}