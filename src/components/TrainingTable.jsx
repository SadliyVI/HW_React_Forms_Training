import React from 'react';
import TrainingRow from './TrainingRow.jsx';

export default function TrainingTable({ items, onEdit, onDelete }) {
    return (
        <div className="data-table">
            <div className="table-header">
                <div className="col-date">Дата (ДД.ММ.ГГ)</div>
                <div className="col-distance">Пройдено км</div>
                <div className="col-actions">Действия</div>
            </div>

            <div className="table-body" id="tableBody">
                {items.length === 0 ? (
                    <div className="empty-state">Нет данных о тренировках</div>
                ) : (
                    items.map((item) => (
                        <TrainingRow
                            key={item.dateIso}
                            item={item}
                            onEdit={() => onEdit(item.dateIso)}
                            onDelete={() => onDelete(item.dateIso)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}