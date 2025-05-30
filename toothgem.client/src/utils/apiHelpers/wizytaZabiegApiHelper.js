export async function createWizytaZabieg(wizytaZabiegDto){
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
  if(!res.ok) throw new Error(`Nie udało się stworzyć nowego WizytaZabieg`);
  return await res.json();
}

export async function deleteWizytaZabiegById(id) {
  const res = await fetch(`https://localhost:7098/api/zabiegwizyta/${id}`, {
    method: "DELETE",
  });
  if(!res.ok) throw new Error(`Nie udało się usunąć WizytaZabieg o id: ${id}`);
  return await res.json();
}