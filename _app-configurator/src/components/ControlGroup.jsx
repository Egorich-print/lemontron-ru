export const ControlGroup = ({icon, children, RightComponent}) => {
	return (
		<div className="control-group">
			{icon ? <span className="material-icons">{icon}</span> : null}
			{children}
			{RightComponent ? <div className="control-group-right">{RightComponent}</div> : null}
		</div>
	);
};
