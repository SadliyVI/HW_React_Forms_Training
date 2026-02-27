import React, { useMemo } from 'react';

function getTodayRu() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
}

export default function TrainingForm({
    date,
    distance,
    isEditing,
    onChangeDate,
    onChangeDistance,
    onSubmit,
    onCancelEdit,
}) {
    const todayPlaceholder = useMemo(() => getTodayRu(), []);

    return (
        <div className="form-container">
            <form id="trainingForm" onSubmit={onSubmit}>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
                        <input
                            type="text"
                            id="date"
                            name="date"
                            placeholder={todayPlaceholder}
                            value={date}
                            onChange={(e) => onChangeDate(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="distance">Пройдено км</label>
                        <input
                            type="number"
                            id="distance"
                            name="distance"
                            placeholder="5.7"
                            step="0.1"
                            min="0"
                            required
                            value={distance}
                            onChange={(e) => onChangeDistance(e.target.value)}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="submit-btn">
                            {isEditing ? 'Сохранить' : 'OK'}
                        </button>

                        {isEditing && (
                            <button
                                type="button"
                                className="submit-btn"
                                onClick={onCancelEdit}
                                title="Отменить редактирование"
                            >
                                Отмена
                            </button>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
}