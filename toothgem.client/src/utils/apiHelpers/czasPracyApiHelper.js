export async function getCzasPracys() {
  try {
    const res = await fetch('https://localhost:7098/api/czaspracy');
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać listy Czasu Pracy, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("getCzasPracys error:", error);
    throw new Error(`Nie udało się pobrać listy Czasu Pracy, ${error.message}`);
  }
  
}

export async function getCzasPracyById(id){
  try {
    const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać Czasu Pracy o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error("getCzasPracyById error:", error);
    throw new Error(`Nie udało się pobrać Czasu Pracy o id: ${id}, ${error.message}`);
  }
}
  

export async function createCzasPracy(czasPracyDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/czaspracy`, {
        method: 'POST',
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          "pracownikId": czasPracyDto.pracownikId,
          "placowkaId": czasPracyDto.placowkaId,
          "data": czasPracyDto.data,
          "czasOd": czasPracyDto.czasOd,
          "czasDo": czasPracyDto.czasDo
          })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowego czasu pracy, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createCzasPracy error:", error);
    throw new Error(`Nie udało się dodać nowego czasu pracy, ${error.message}`);
  }
  
 }

 export async function updateCzasPracyById(id, czasPracyDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`, {
      method: 'PUT',
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          "pracownikId": czasPracyDto.pracownikId,
          "placowkaId": czasPracyDto.placowkaId,
          "data": czasPracyDto.data,
          "czasOd": czasPracyDto.czasOd,
          "czasDo": czasPracyDto.czasDo
          })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować czasu pracy o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("updateCzasPracyById error:", error);
    throw new Error(`Nie udało się zaktualizować czasu pracy o id: ${id}, ${error.message}`);
  }
  
 }

 export async function deleteCzasPracy(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/czaspracy/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć czasu pracy o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteCzasPracy error:", error);
    throw new Error(`Nie udało się usunąć czasu pracy o id: ${id}, ${error.message}`);
  }
    
 }