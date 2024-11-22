import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'react-i18next';
import { T } from '../../hooks/useTranslationMap';

import './TeacherCard.scss';

const TeacherCard = ({ teacher }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/teacher/${teacher._id}`);
  };

  return (
    <div className="teacher-card" onClick={handleCardClick}>
      <div className="img-container">
        <img src={teacher.image} alt={teacher.fullName} />
      </div>

      <div className="teacher-info">
        {/* Teacher status */}
        <div className={`teacher-status ${teacher.status.toLowerCase()}`}>
          <span className="status-indicator"></span>
          {t(T.TEACHER[teacher.status.toUpperCase()] || `teacher.${teacher.status.toLowerCase()}`)}
        </div>

        {/* Teacher name */}
        <h3>{teacher.fullName}</h3>

        {/* Teacher fields */}
        <p>
          {teacher.fields && teacher.fields.length > 0
            ? teacher.fields
                .map((field) => t(T.COURSE_CATEGORIES[field.toUpperCase()] || `courseCategories.${field.toLowerCase()}`))
                .join(', ')
            : t('courseCategories.unknown')}
        </p>
      </div>
    </div>
  );
};

export default TeacherCard;