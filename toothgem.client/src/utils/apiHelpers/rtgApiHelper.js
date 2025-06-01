export async function getRtg() {
  try{
    const res = await fetch(`https://localhost:7098/api/rtg`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać rtg, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("getRtg error:", error);
    throw new Error(`Nie udało się pobrać rtg: ${error.message}`);
  }
  
}

export async function createRtg(pacjentId, opisRtg, dataRtg, file) {
  const formattedDate = new Date(dataRtg).toISOString().split('T')[0];
  
  const url = `https://localhost:7098/api/rtg`;
  url.searchParams.set(["pacjentId", pacjentId],["opis", opisRtg], ["data", formattedDate]);
  const formData = new FormData();
  formData.append('file', file);
  try{
    const res = await fetch(url, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć rtg, ErrorMessage: ${errorMessage}`);  
    }
    return await res.json();
  } catch(error){
    console.error("createRtg error:", error);
    throw new Error(`Nie udało się stworzyć rtg: ${error.message}`);
  }
  
}

export async function deleteRtgById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/rtg/${id}`,{
      method: "DELETE"
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć rtg o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error){
    console.error("deleteRtgById error:", error);
    throw new Error(`Nie udało się usunąć rtg po id: ${error.message}`);
  }
}