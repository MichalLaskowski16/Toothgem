export async function getRolas() {
  try{
    const res = await fetch(`https://localhost:7098/rola`);
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać ról, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("getRolas error:", error);
    throw new Error(`Nie udało się pobrać ról: ${error.message}`);
  }
}

export async function createRola(nazwaRoli) {
  try{
    const res = await fetch(`https://localhost:7098/rola`, {
      method:"POST",
      headers: {"Content-Type": "application/json; charset=utf-8"},
      body: 
        JSON.stringify({
          nazwa: nazwaRoli
        })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać roli, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error){
    console.error("createRola error:", error);
    throw new Error(`Nie udało się dodać ról: ${error.message}`);
  }
  
}

export async function deleteRolaById(id) {
  try{
    const res = await fetch(`https://localhost:7098/rola/${id}`,{
    method: "DELETE"
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć roli o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteRolaById error:", error);
    throw new Error(`Nie udało się usunąć roli o id: ${id}, ${error.message}`);
  }
  
}