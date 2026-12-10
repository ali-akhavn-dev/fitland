const normalizeLocations = (provinces) => {
  const newProvincesFormat = provinces.map((province) => ({
    ...province,
    label: province.name,
    value: String(province.id),
  }));

  return newProvincesFormat;
};

const getLaterDays = (count) => {
  const today = Date.now();
  return new Date(today + count * 24 * 60 * 60 * 1000).toLocaleDateString();
};

const getShippingDates = () => {
  const comingDays = Array.from({ length: 4 }, (_, index) => {
    const twoDaysLater = getLaterDays(index + 2);
    return {
      date: twoDaysLater,
      jalaali: new Date(twoDaysLater).toLocaleDateString("fa", {
        day: "2-digit",
        month: "long",
      }),
    };
  });
  return comingDays;
};

export { normalizeLocations, getShippingDates };
