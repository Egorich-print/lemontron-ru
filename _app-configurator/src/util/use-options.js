import { useMemo, useState } from 'react';

export function useOptions(options) {
	const defaultOption = useMemo(() => {
		return options.find(option => option.isDefault) || options[0];
	}, [options]);

	const [selectedValue, setValue] = useState(defaultOption.label);

	const selectedOption = useMemo(() => {
		return options.find((option) => option.label === selectedValue) || options[0] || null;
	}, [options, selectedValue]);

	return {
		selected: selectedOption, setValue, options,
	};
}
