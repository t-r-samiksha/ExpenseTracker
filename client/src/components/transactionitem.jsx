import '../styles/transitem.css'

function TransactionItem({ name, category, account, amount }) {
  const categoryStyles = {
    Cafes:       { icon: '🍵', color: '#9533e5', bgColor: '#F3E7FD' },
    Coffee:      { icon: '☕', color: '#eb9d2f', bgColor: '#FFF1DC' },
    Food:        { icon: '🍔', color: '#e82a36', bgColor: '#FFE0E2' },
    Flowers:     { icon: '💐', color: '#1bd3ca', bgColor: '#E4FAF8' },
    Groceries:   { icon: '🛒', color: '#0f7f56', bgColor: '#E6F9F1' },
    Transport:   { icon: '🚗', color: '#e17236', bgColor: '#FFF1E9' },
    Books:       { icon: '📚', color: '#f74538', bgColor: '#FFE7E5' },
    Utilities:   { icon: '💡', color: '#5468d7', bgColor: '#EDF0FC' },
    Entertainment: { icon: '🎮', color: '#5eb115', bgColor: '#F3FBE4' },
    Shopping:    { icon: '🛍️', color: '#d647b2', bgColor: '#FCECF7' },
    Rent:        { icon: '🏠', color: '#27a4c3', bgColor: '#DFF2F7' },
    Salary:      { icon: '💰', color: '#0dc149', bgColor: '#E8FFF3' },
    Travel:      { icon: '✈️', color: '#f7463c', bgColor: '#FFE2E0' },
    Others:      { icon: '📦', color: '#7c7c7c', bgColor: '#f0f0f0' }
};

function getCategoryStyle(title) {
  return categoryStyles[title] || categoryStyles["Others"];
}

const style = getCategoryStyle(category)

    return (

        <div className="transactionitem" >
            <p className="transicon" style={{backgroundColor: style.bgColor}}>{style.icon}</p>
            <p className="transtitle">{name}</p>
            <p className="category small" style={{color: style.color, backgroundColor: style.bgColor}}>{category}</p> {/*  */}
            <p className="account small">{account}</p>
            <p className="amount">-${amount}</p>
        </div>
        
    );
}
export default TransactionItem;