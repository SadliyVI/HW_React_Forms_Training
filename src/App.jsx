import React, { useMemo, useState } from 'react';
import TrainingForm from './components/TrainingForm.jsx';
import TrainingTable from './components/TrainingTable.jsx';
import { compareIsoDesc, isoToRu, parseRuDateToISO } from './utils/date.js';

function getTodayRu() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

const initial = [
  { dateIso: '2026-01-20', dateRu: '20.01.2026', km: 5.7 },
  { dateIso: '2026-01-19', dateRu: '19.01.2026', km: 14.2 },
  { dateIso: '2026-01-18', dateRu: '18.01.2026', km: 3.4 },
];

export default function App() {
  const [items, setItems] = useState(initial);

  const [editingIso, setEditingIso] = useState(null);

  const [formDate, setFormDate] = useState('');
  const [formDistance, setFormDistance] = useState('');

  const sortedItems = useMemo(
    () => [...items].sort((a, b) => compareIsoDesc(a.dateIso, b.dateIso)),
    [items]
  );

  const resetForm = () => {
    setFormDate('');
    setFormDistance('');
  };

  const cancelEdit = () => {
    setEditingIso(null);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dateRu = formDate.trim() === '' ? getTodayRu() : formDate.trim();

    const iso = parseRuDateToISO(dateRu);
    if (!iso) {
      alert('Неверный формат даты. Используйте ДД.ММ.ГГГГ, например 20.07.2019');
      return;
    }

    const km = Number(formDistance);
    if (!Number.isFinite(km) || km < 0) {
      alert('Введите корректное значение километров (число ≥ 0).');
      return;
    }

    setItems((prev) => {
      const next = [...prev];

      if (editingIso) {

        const idx = next.findIndex((x) => x.dateIso === editingIso);
        if (idx !== -1) next.splice(idx, 1);

        const sameIdx = next.findIndex((x) => x.dateIso === iso);
        if (sameIdx !== -1) {
          next[sameIdx] = { ...next[sameIdx], km: next[sameIdx].km + km };
        } else {
          next.push({ dateIso: iso, dateRu: isoToRu(iso), km });
        }

        return next;
      }

      const foundIdx = next.findIndex((x) => x.dateIso === iso);
      if (foundIdx !== -1) {
        next[foundIdx] = { ...next[foundIdx], km: next[foundIdx].km + km };
      } else {
        next.push({ dateIso: iso, dateRu: isoToRu(iso), km });
      }

      return next;
    });

    setEditingIso(null);
    resetForm();
  };

  const handleDelete = (dateIso) => {
    setItems((prev) => prev.filter((x) => x.dateIso !== dateIso));
    if (editingIso === dateIso) cancelEdit();
  };

  const handleEdit = (dateIso) => {
    const found = items.find((x) => x.dateIso === dateIso);
    if (!found) return;

    setEditingIso(dateIso);
    setFormDate(found.dateRu);
    setFormDistance(String(found.km));
  };

  return (
    <div className="container">
      <TrainingForm
        date={formDate}
        distance={formDistance}
        isEditing={Boolean(editingIso)} 
        onChangeDate={setFormDate}
        onChangeDistance={setFormDistance}
        onSubmit={handleSubmit}
        onCancelEdit={cancelEdit}
      />

      <TrainingTable
        items={sortedItems}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}