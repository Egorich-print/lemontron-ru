export const Button = ({icon, title, onClick}) => {
	return (
		<button type="button" className="btn" onClick={onClick}>
			<span className="material-icons">{icon}</span>
			<span>{title}</span>
		</button>
	);
};
