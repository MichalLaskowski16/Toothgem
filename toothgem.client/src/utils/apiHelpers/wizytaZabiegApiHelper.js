export async function createWizytaZabieg(wizytaZabiegDto){
  try {
    const res = await fetch(`https://localhost:7098/api/zabiegwizyta`, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify({
        "wizytaid": wizytaZabiegDto.wizytaid,
        "zabiegid": wizytaRequestDto.zabiegid,
        "ilosc": wizytaRequestDto.ilosc,
        "zabid": wizytaRequestDto.zabid,
      })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się stworzyć nowego WizytaZabieg, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("createWizytaZabieg error:", error);
    throw new Error(`Nie udało się stworzyć nowego WizytaZabieg: ${error.message}`);
  }
  
}

export async function deleteWizytaZabiegById(id) {
  try{
    const res = await fetch(`https://localhost:7098/api/zabiegwizyta/${id}`, {
      method: "DELETE",
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć WizytaZabieg o id: ${id}, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("deleteWizytaZabieg error:", error);
    throw new Error(`Nie udało się usunąć WizytaZabieg po id: ${error.message}`);
  }
}