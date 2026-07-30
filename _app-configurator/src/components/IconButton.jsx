export const IconButton = ({icon, title, onClick, hidden}) => {
	return (
		<button type="button" className="icon-button" onClick={onClick} title={title}>
			<span className="material-icons">{icon}</span>
		</button>
	);
};
