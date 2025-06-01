export async function getParagon() {
  try {
    const res = await fetch(`https://localhost:7098/api/paragon`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać paragonów, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("getParagon error:", error);
    throw new Error(`Nie udało się pobrać paragonów, ${error.message}`);
  }
}

export async function createParagon(paragonDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/paragon`,{
      method: "POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: JSON.stringify({
        "sygnatura": paragonDto.sygnatura,
        "data": paragonDto.data,
        "kwota": paragonDto.kwota,
        "vat": paragonDto.vat,
        "wizytaid": paragonDto.wizytaid,
      })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowego paragonu, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createParagon error:", error);
    throw new Error(`Nie udało się dodać nowego paragonu, ${error.message}`);
  }
  
}

export async function getParagonById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/paragon/${id}`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać paragonu o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getParagonById error:", error);
    throw new Error(`Nie udało się pobrać paragonu o id: ${id}, ${error.message}`);
  }
  
}

export async function deleteParagonById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/paragon/${id}`, {
      method: "DELETE"
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć paragonu o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("deleteParagonById error:", error);
    throw new Error(`Nie udało się usunąć paragonu o id: ${id}, ${error.message}`);
  }
  
}