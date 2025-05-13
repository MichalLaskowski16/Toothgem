const cache = {
  pacjent: new Map(),
  pracownik: new Map(),
  zwolnienie: new Map()
};

export async function getEntityById(entityType, id, fetchFn) {
  const entityCache = cache[entityType];
  if (entityCache.has(id)) {
    return entityCache.get(id);
  }

  const entity = await fetchFn(id);
  if (entity) {
    entityCache.set(id, entity);
  }
  return entity;
}