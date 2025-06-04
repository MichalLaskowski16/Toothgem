export async function getPlacowkas() {
  try{
    const res = await fetch(`https://localhost:7098/api/placowka`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać placówek, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
    // return json.data;
  } catch(error) {
    console.error("getPlacowkas error:", error);
    throw new Error(`Nie udało się pobrać placówek, ${error.message}`);
  }
  
}

export async function createPlacowka(placowkaRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/placowka`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": placowkaRequestDto.nazwa,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowej placówki, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createPlacowka error:", error);
    throw new Error(`Nie udało się stworzyć nowej placówki, ${error.message}`);
  }
  
}

export async function getPlacowkaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/placowka/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać placówki o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getPlacowkaById error:", error);
    throw new Error(`Nie udało się pobrać placówki o id: ${id}, ${error.message}`);
  }
  
}

export async function deletePlacowkaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/placowka/${id}`, {
      method: "DELETE"
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć placówki o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("deletePlacowkaById error:", error);
    throw new Error(`Nie udało się usunąć placówki o id: ${id}, ${error.message}`);
  }
  
}

export async function updatePlacowkaById(id, placowkaRequestDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/placowka/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": placowkaRequestDto.nazwa,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować placówki o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updatePlacowkaById error:", error);
    throw new Error(`Nie udało się zaktualizować placówki o id: ${id}, ${error.message}`);
  }
  
}