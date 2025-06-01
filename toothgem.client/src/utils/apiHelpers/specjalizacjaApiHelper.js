export async function getSpecjalizacje(){
  try{
    const res = await fetch(`https://localhost:7098/api/specjalizacje`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać specjalizacji, ErrorMessage: ${errorMessage}`);
    }
    return res.json();
  } catch(error){
    console.error("getSpecjalizacje error:", error);
    throw new Error(`Nie udało się pobrać specjalizacji: ${error.message}`);
  }
  
}

export async function createSpecjalizacja(specjalizacjaRequestDto){
  try{
    const res = await fetch(`https://localhost:7098/api/specjalizacje`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": specjalizacjaRequestDto.nazwa,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowej specjalizacji, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error){
    console.error("createSpecjalizacja error:", error);
    throw new Error(`Nie udało się stworzyć nowej specjalizacji: ${error.message}`);
  }
  
}

export async function getSpecjalizacjaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać specjalizacji o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error){
    console.error("getSpecjalizacjaById error:", error);
    throw new Error(`Nie udało się pobrać specjalizacji po id: ${error.message}`);
  }
  
}

export async function deleteSpecjalizacjaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`, {
    method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć specjalizacji o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteSpecjalizacjaById error:", error);
    throw new Error(`Nie udało się usunąć specjalizacji po id: ${error.message}`);
  }
  
}

export async function updateSpecjalizacjaById(id, specjalizacjaRequestDto) {
  try{
      const res = await fetch(`https://localhost:7098/api/specjalizacje/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": specjalizacjaRequestDto.nazwa,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować specjalizacji o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updateSpecjalizacjaById error:", error);
    throw new Error(`Nie udało się zaktualizować specjalizacji po id: ${error.message}`);
  }
  
}