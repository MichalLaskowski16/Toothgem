export async function getAddresses() {
  try{
    const res = await fetch('https://localhost:7098/adres');
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się pobrać listy adresów, ErrorMessage: ${errorMessage}`);
    } 
    return await res.json();
  } catch(error) {
    console.error("getAddresses error:", error);
    throw new Error(`Nie udało się pobrać listy adresów, ${error.message}`);
  }
  
 }

 export async function createAddress(ulica, nrDomu, nrMieszkania, miejscowosc) {
  try{
    const res = await fetch(`https://localhost:7098/adres`, {
      method: 'POST',
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        "ulica": ulica,
        "nrDomu": nrDomu,
        "nrMieszkania": nrMieszkania,
        "miejscowosc": miejscowosc
        })
    });
    if(!res.ok){
      const errorMessage = await res.text();
      throw new Error(`Nie udało się dodać nowego adresu, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch (error) {
    console.error("createAddress error:", error);
    throw new Error(`Nie udało się dodać nowego adresu, ${error.message}`);
  }
  
 }

 export async function deleteAddressById(id) {
  try{
    const res = await fetch(`https://localhost:7098/adres/${id}`, {
      method: 'DELETE'
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się usunąć adresu o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("deleteAddressById error:", error);
    throw new Error(`Nie udało się usunąć adresu o id: ${id}, ${error.message}`);
  }
    
 }

 export async function updateAddress(id, ulica, nrDomu, nrMieszkania, miejscowosc) {
  try {
    const url = new URL(`https://localhost:7098/adres/${id}`);
    url.searchParams.append("ulica", ulica);
    url.searchParams.append("nrDomu", nrDomu);
    if(nrMieszkania !== null && nrMieszkania !== undefined) {
      url.searchParams.append("nrMieszkania", nrMieszkania);
    }
    url.searchParams.append("miejscowosc", miejscowosc);

    const res = await fetch(url.toString(), {
      method: 'PUT'
    });
    if(!res.ok) {
      const errorMessage = await res.text();
      throw new Error(`Nie udało się zaktualizować adresu o id: ${id}, ErrorMessage: ${errorMessage}`);
    }
    return await res.json();
  } catch(error) {
    console.error("updateAddress error:", error);
    throw new Error(`Nie udało się zaktualizować adresu o id: ${id}, ${error.message}`);
  }
  
 }