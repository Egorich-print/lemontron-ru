export function Select({label, name, options}) {
	return (
		<label>
			<span>{label}</span>
			<select
				name={name}
				required
				value={options.selected.label}
				onChange={e => options.setValue(e.target.value)}
			>
				{options.options.map(option => (
					<option
						key={option.label}
						value={option.label}
						title={option.title}
						children={option.label}
					/>
				))}
			</select>
		</label>
	);
}
