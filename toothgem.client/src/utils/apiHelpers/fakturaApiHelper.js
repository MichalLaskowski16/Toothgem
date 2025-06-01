export async function getFakturas(){
  try {
    const res = await fetch(`https://localhost:7098/api/faktura`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać listy faktur, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("getFakturas error:", error);
    throw new Error(`Nie udało się pobrać listy faktur, ${error.message}`);
  }
  
}

export async function getFakturaById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/faktura/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać faktury o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getFakturaById error:", error);
    throw new Error(`Nie udało się pobrać faktury o id: ${id}, ${error.message}`);
  }
  
}

export async function createFaktura(fakturaDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/faktura`, {
      method: 'POST',
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          "sygnatura": fakturaDto.sygnatura,
          "data": fakturaDto.data,
          "kwota": fakturaDto.kwota,
          "vat": fakturaDto.vat,
          "nip": fakturaDto.nip,
          "wizytaId": fakturaDto.wizytaId
          })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowej faktury, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createFaktura error:", error);
    throw new Error(`Nie udało się dodać nowej faktury, ${error.message}`);
  }
  
}

export async function deleteFaktura(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/faktura/${id}`,{
      method: 'DELETE'
    });
    if(!res.ok) {
      const errorMessage = res.text();
      throw new Error(`Nie udało się usunąć faktury o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteFaktura error:", error);
    throw new Error(`Nie udało się usunąć faktury o id: ${id}, ${error.message}`);
  }
  
}