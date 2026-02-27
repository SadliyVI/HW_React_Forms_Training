import React from 'react';
import { formatKm } from '../utils/date.js';

export default function TrainingRow({ item, onEdit, onDelete }) {
    return (
        <div className="table-row" data-date={item.dateIso}>
            <div className="col-date">{item.dateRu}</div>
            <div className="col-distance">{formatKm(item.km)}</div>
            <div className="col-actions">
                <button className="action-btn edit-btn" title="Редактировать" onClick={onEdit}>
                    ✎
                </button>
                <button className="action-btn delete-btn" title="Удалить" onClick={onDelete}>
                    ✕
                </button>
            </div>
        </div>
    );
}