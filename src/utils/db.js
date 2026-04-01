const db = {
  get: (key) => JSON.parse(localStorage.getItem(`asha_${key}`) || "[]"),

  set: (key, data) =>
    localStorage.setItem(`asha_${key}`, JSON.stringify(data)),

  saveRecord: async (type, data) => {
    const records = db.get("records");

    const newRecord = {
      ...data,
      id: Date.now(),
      type,
      timestamp: new Date().toISOString(),
      synced: false,
    };

    const updated = [newRecord, ...records];
    db.set("records", updated);
    return newRecord;
  },
};

export default db;