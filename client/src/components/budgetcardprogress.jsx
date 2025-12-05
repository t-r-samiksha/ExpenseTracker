import React from "react";
import "../styles/photocard.css";

const BudgetCardProgress = ({ title, expense, budget ,  onEdit }) => {

  const percent = Math.min(100, Math.round((expense / budget) * 100));
  console.log(expense)
  const categoryStyles = {
    Cafes:         { icon: '🍵', color: '#9533e5', bgColor: '#F3E7FD' },
    Coffee:        { icon: '☕', color: '#eb9d2f', bgColor: '#FFF1DC' },
    Food:          { icon: 'https://cdn-icons-png.flaticon.com/128/9718/9718703.png', color: '#e82a36', bgColor: '#FFE0E2' },
    Flowers:       { icon: '💐', color: '#1bd3ca', bgColor: '#E4FAF8' },
    Groceries:     { icon: '🛒', color: '#0f7f56', bgColor: '#E6F9F1' },
    Transport:     { icon: '🚗', color: '#e17236', bgColor: '#FFF1E9' },
    Books:         { icon: '📚', color: '#f74538', bgColor: '#FFE7E5' },
    Utilities:     { icon: '💡', color: '#5468d7', bgColor: '#EDF0FC' },
    Entertainment: { icon: '🎮', color: '#5eb115', bgColor: '#F3FBE4' },
    Shopping:      { icon: '🛍️', color: '#d647b2', bgColor: '#FCECF7' },
    Rent:          { icon: '🏠', color: '#27a4c3', bgColor: '#DFF2F7' },
    Salary:        { icon: '💰', color: '#0dc149', bgColor: '#E8FFF3' },
    Travel:        { icon: '✈️', color: '#f7463c', bgColor: '#FFE2E0' }
  };

  const category = categoryStyles[title] || {
    icon: "❓", color: "#ccc", bgColor: "#f1f1f1"
  };

  const isImage = category.icon.startsWith("http");

  return (
    <div className="photo-card">
      <div className="photo-icon" style={{ backgroundColor: category.bgColor }}>
        {isImage ? (
          <img src={category.icon} alt={`${title} icon`} />
        ) : (
          <div style={{ fontSize: 26 }}>{category.icon}</div>
        )}
      </div>
      <div className="photo-content">
        <p className="photo-title">{title}</p>
        <p className="photo-chapter">{percent}% of ${budget}</p>
        <div className="photo-progress-bar">
          <div
            className="photo-progress"
            style={{ width: `${percent}%`, backgroundColor: category.color }}
          ></div>
        </div>
      </div>
      <div className="photo-menu" onClick={onEdit}>
        <img
          src="https://cdn-icons-png.flaticon.com/128/2985/2985043.png"
          alt="menu"
          height={20}
        />
      </div>
    </div>
  );
};

export default BudgetCardProgress;
