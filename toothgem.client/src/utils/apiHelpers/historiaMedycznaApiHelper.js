export async function createHistoriaMedyczna(historiaMedycznaDto) {
  try{ 
    const res = await fetch(`https://localhost:7098/api/historiamedyczna`, {
      method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "opis": historiaMedycznaDto.opis,
        "wizytaId": historiaMedycznaDto.wizytaId,
        "zabId": historiaMedycznaDto.zabId
        })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowej historii medycznej, ErrorMessage:  ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createHistoriaMedyczna error:", error);
    throw new Error(`Nie udało się dodać nowej historii medycznej, ${error.message}`);
  }
  
}

export async function deleteHistoriaMedycznaById(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/historiamedyczna/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć historii medycznej o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteHistoriaMedycznaById error:", error);
    throw new Error(`Nie udało się usunąć historii medycznej o id: ${id}, ${error.message}`);
  }
  
}