const normalizeLocations = (provinces) => {
  const newProvincesFormat = provinces.map((province) => ({
    ...province,
    label: province.name,
    value: String(province.id),
  }));

  return newProvincesFormat;
};

export { normalizeLocations }