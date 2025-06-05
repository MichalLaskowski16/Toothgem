export async function getReceptas() {
  try{
    const res = await fetch(`https://localhost:7098/api/recepta`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać recept, ErrorMessage: ${errorMessage}`);
    } 
    return res.json();
  } catch(error) {
    console.error("getReceptas error:", error);
    throw new Error(`Nie udało się pobrać recept: ${error.message}`);
  }
  
}

export async function createRecepta(receptaRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/recepta`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "data": receptaRequestDto.data,
        "lek": receptaRequestDto.lek,
        "opis": receptaRequestDto.opis,
        "pacjentid": receptaRequestDto.pacjentid,
        "pracownikid": receptaRequestDto.pracownikid,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowej recepty, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createRecepta error:", error);
    throw new Error(`Nie udało się stworzyć nowej recepty: ${error.message}`);
  }
  
}

export async function getReceptaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/recepta/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać recepta o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getReceptaById error:", error);
    throw new Error(`Nie udało się pobrać recepta o id: ${id}, ${error.message}`);
  }
  
}

export async function updateReceptaById(id, receptaRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/recepta/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "data": receptaRequestDto.data,
        "lek": receptaRequestDto.lek,
        "opis": receptaRequestDto.opis,
        "pacjentid": receptaRequestDto.pacjentid,
        "pracownikid": receptaRequestDto.pracownikid,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować recepty o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("updateReceptaById error:", error);
    throw new Error(`Nie udało się zaktualizować recepty o id: ${id}, ${error.message}`);
  }
  
}

export async function deleteReceptaById(id) {
  try {
    console.log(`delete recepta o id: ${id}`);
    const res = await fetch(`https://localhost:7098/api/recepta/${id}`, {
      method: "DELETE",
    });
    
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć recepty o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.status;
    console.log(data);
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("deleteReceptaById error:", error);
    throw new Error(`Nie udało się usunąć recepty o id: ${id}, ${error.message}`);
  }
  
}