import { useMemo, useState } from 'react';

export function useOptions(options) {
	const defaultOption = useMemo(() => {
		return options.find(option => option.isDefault) || options[0];
	}, [options]);

	const [id, setId] = useState(defaultOption._id);

	const selected = useMemo(() => {
		return options.find(r => r._id === id);
	}, [options, id]);

	return {selected, setId, options};
}
