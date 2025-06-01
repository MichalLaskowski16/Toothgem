export async function getMaterials(){
  try {
    const res = await fetch('https://localhost:7098/api/material');
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać listy materiałów, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("getMaterials error:", error);
    throw new Error(`Nie udało się pobrać listy materiałów, ${error.message}`);
  }
  
}

export async function getMaterialById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/material/${id}`);
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać materiału o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    const data = await res.json();
    return Array.isArray(data) ? data[0] : data;
  } catch(error) {
    console.error("getMaterialById error:", error);
    throw new Error(`Nie udało się pobrać materiału o id: ${id}, ${error.message}`);
  }
  
}

export async function createMaterial(materialRequestDto) {
  try{
    const res = await fetch('https://localhost:7098/api/material', {
      method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "nazwa": materialRequestDto.nazwa,
        })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowego materiału, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("createMaterial error:", error);
    throw new Error(`Nie udało się dodać nowego materiału, ${error.message}`);
  }
  
}

export async function updateMaterial(id, materialRequestDto) {
  try {
    const res = await fetch(`https://localhost:7098/api/material/${id}`, {
      method: 'PUT',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "nazwa": materialRequestDto.nazwa,
        })
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować materiału o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch (error) {
    console.error("updateMaterial error:", error);
    throw new Error(`Nie udało się zaktualizować materiału o id: ${id}, ${error.message}`);
  }
  
}

export async function deleteMaterial(id) {
  try {
    const res = await fetch(`https://localhost:7098/api/material/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć materiału o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch (error) {
    console.error("deleteMaterial error:", error);
    throw new Error(`Nie udało się usunąć materiału o id: ${id}, ${error.message}`);
  }
  
}

