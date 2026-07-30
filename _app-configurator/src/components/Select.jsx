export const Select = ({name, options, initial}) => {
	return (
		<label>
			<span className={(initial && initial !== options.selected._id) ? 'select-label changed' : 'select-label'}>{name}</span>
			<select
				name={name}
				required
				value={options.selected._id}
				onChange={e => options.setId(e.target.value)}
			>
				{options.options.map(option => (
					<option
						key={option._id}
						value={option._id}
						title={option.description}
						children={option.name}
					/>
				))}
			</select>
		</label>
	);
};
