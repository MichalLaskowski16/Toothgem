export async function getZabiegs() {
  try{
    const res = await fetch(`https://localhost:7098/api/zabieg`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać zabiegów, ErrorMessage: ${errorMessage}`);
    }
    return res.json();
  } catch(error) {
    console.error("getZabiegs error:", error);
    throw new Error(`Nie udało się pobrać zabiegów: ${error.message}`);
  }
}

export async function createZabieg(zabiegRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/zabieg`, {
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": zabiegRequestDto.nazwa,
        "cena": zabiegRequestDto.cena,
        "opis": zabiegRequestDto.opis,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowego zabiegu, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createZabieg error:", error);
    throw new Error(`Nie udało się stworzyć zabiegu: ${error.message}`);
  }
}

export async function getZabiegById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/zabieg/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać zabiegu o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getZabiegById error:", error);
    throw new Error(`Nie udało się pobrać zabiegu po id: ${error.message}`);
  }
}

export async function updateZabiegById(id, zabiegRequestDto) {
  try{
    const res = await fetch(`https://localhost:7098/api/zabieg/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "nazwa": zabiegRequestDto.nazwa,
        "cena": zabiegRequestDto.cena,
        "opis": zabiegRequestDto.opis,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować zabiegu o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updateZabiegById error:", error);
    throw new Error(`Nie udało się zaktualizować zabiegu o id: ${id}, ${error.message}`);
  }
}

export async function deleteZabiegById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/zabieg/${id}`, {
      method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć zabiegu o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("deleteZabiegById error:", error);
    throw new Error(`Nie udało się usunąć zabiegu po id: ${error.message}`);
  }
  
}