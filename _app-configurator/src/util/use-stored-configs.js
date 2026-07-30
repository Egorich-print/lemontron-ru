import { useEffect, useState } from 'react';

const PRESETS_STORAGE_KEY = 'configurator_presets_v1';

export const NULL = '__null__';

const parseStoredConfigs = () => {
	try {
		const raw = window.localStorage.getItem(PRESETS_STORAGE_KEY);
		if (!raw) return [];
		return JSON.parse(raw);
	} catch (err) {
		return [];
	}
};

export function useStoredConfigs(selects) {
	const initStored = parseStoredConfigs();
	const [configs, setConfigs] = useState(initStored);
	const [selectedConfigId, setSelectedConfigId] = useState(initStored[0]?._id);

	useEffect(() => { // Load values on page load
		if (initStored[0]) loadConfig(initStored[0].values);
	}, []);

	useEffect(() => { // Persist state
		window.localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(configs));
	}, [configs]);

	const getCurrentPresetIds = () => ({
		chassis: selects.selectChassis.selected._id,
		tool: selects.selectTool.selected._id,
		extruderCurrent: selects.selectExtruderCurrent.selected._id,
		motionCurrent: selects.selectMotionCurrent.selected._id,
		partCooling: selects.selectPartCooling.selected._id,
		chassisFans: selects.selectChassisFans.selected._id,
		probeCount: selects.selectProbeCount.selected._id,
		homingSensitivity: selects.selectHomingSensitivity.selected._id,
		extruder: selects.selectExtruder.selected._id,
	});

	const loadConfig = (values) => {
		console.log('Load:', values);
		if (values.chassis) selects.selectChassis.setId(values.chassis);
		if (values.tool) selects.selectTool.setId(values.tool);
		if (values.extruderCurrent) selects.selectExtruderCurrent.setId(values.extruderCurrent);
		if (values.motionCurrent) selects.selectMotionCurrent.setId(values.motionCurrent);
		if (values.partCooling) selects.selectPartCooling.setId(values.partCooling);
		if (values.chassisFans) selects.selectChassisFans.setId(values.chassisFans);
		if (values.probeCount) selects.selectProbeCount.setId(values.probeCount);
		if (values.homingSensitivity) selects.selectHomingSensitivity.setId(values.homingSensitivity);
		if (values.extruder) selects.selectExtruder.setId(values.extruder);
	};

	const selectedConfig = configs.find(r => r._id === selectedConfigId);

	return {
		configs,
		selectedConfigId,
		selectedConfigValues: selectedConfig?.values || {},
		handlePresetChange(e) {
			const id = e.target.value;
			const preset = configs.find(r => r._id === id);
			loadConfig(preset.values);
			setSelectedConfigId(preset._id);
		},
		renameConfig() {
			if (!selectedConfig) return;

			const nextName = window.prompt('Rename Config:', selectedConfig.name)?.trim();
			if (!nextName) return;

			setConfigs(configs.map(r => (r._id === selectedConfig._id ? {...r, name: nextName} : r)));
		},
		deleteSelectedConfig() {
			if (!selectedConfig) return;

			const ok = window.confirm(`Delete "${selectedConfig.name}"?`);
			if (!ok) return;

			setConfigs(configs.filter((preset) => preset._id !== selectedConfig._id));
			setSelectedConfigId();
		},
		saveConfig() {
			let name = selectedConfig?.name;
			if (!name) name = window.prompt('Config Name:')?.trim();
			console.log('Saving preset', name);
			if (!name) return;

			const existing = configs.find(config => config.name.toLowerCase() === name.toLowerCase());

			const newConfig = {
				'_id': existing?._id || crypto.randomUUID(),
				name,
				'values': getCurrentPresetIds(),
			};

			setConfigs(existing ?
				configs.map(r => (r._id === existing._id ? newConfig : r)) :
				[...configs, newConfig]);
			setSelectedConfigId(newConfig._id);
		},
	};
}
