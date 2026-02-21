import { useRef, useState } from 'react';
import Mustache from 'mustache';
import { Select } from './components/Select.jsx';
import { ConfigDiff } from './components/ConfigDiff.jsx';
import { downloadZip } from './util/download-zip.js';
import { useOptions } from './util/use-options.js';
import printerCfgTemplate from './templates/printer.cfg?raw';
import {
	chassisOptions,
	partCoolingOptions,
	chassisCoolingOptions,
	extruderCurrentOptions,
	extruderOptions,
	homingSensitivityOptions,
	motionCurrentOptions,
	probeCountOptions,
	toolOptions,
} from './config-options.js';

function buildPrinterConfig(selectedOptions) {
	const config = selectedOptions.reduce((acc, cur) => {
		return {...acc, ...cur};
	}, {});

	const probeMinX = Math.ceil(5);
	const probeMinY = Math.floor(-10);
	const probeMaxX = Math.ceil(180);
	const probeMaxY = Math.floor(155);

	config.mesh_min = `${probeMinX},${probeMinY}`;
	config.mesh_max = `${probeMaxX},${probeMaxY}`;

	return config;
}

export default function App() {
	const selectChassis = useOptions(chassisOptions);
	const selectTool = useOptions(toolOptions);
	const selectExtruderCurrent = useOptions(extruderCurrentOptions);
	const selectMotionCurrent = useOptions(motionCurrentOptions);
	const selectPartCooling = useOptions(partCoolingOptions);
	const selectChassisFans = useOptions(chassisCoolingOptions);
	const selectProbeCount = useOptions(probeCountOptions);
	const selectHomingSensitivity = useOptions(homingSensitivityOptions);
	const selectExtruder = useOptions(extruderOptions);

	const config = buildPrinterConfig([
		selectChassis.selected.alias,
		selectTool.selected.alias,
		selectExtruderCurrent.selected.alias,
		selectMotionCurrent.selected.alias,
		selectPartCooling.selected.alias,
		selectChassisFans.selected.alias,
		selectProbeCount.selected.alias,
		selectHomingSensitivity.selected.alias,
		selectExtruder.selected.alias,
	]);
	const printerCfg = Mustache.render(printerCfgTemplate, config);
	const defaultPrinterCfgRef = useRef(printerCfg);
	const [moonrakerTestStatus, setMoonrakerTestStatus] = useState('');
	const [isTestingMoonraker, setIsTestingMoonraker] = useState(false);

	const handleSubmit = async (event) => {
		event.preventDefault();
		await downloadZip(printerCfg);
	};

	const handleTestMoonraker = async () => {
		setIsTestingMoonraker(true);
		setMoonrakerTestStatus('Testing connection to http://lemon.local ...');

		try {
			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), 5000);
			const response = await fetch('http://lemon.local/server/info', {
				method: 'GET',
				signal: controller.signal,
			});
			clearTimeout(timeoutId);

			if (!response.ok) {
				setMoonrakerTestStatus(`Moonraker reachable, but returned HTTP ${response.status}.`);
			} else {
				setMoonrakerTestStatus('Connected to Moonraker at http://lemon.local.');
			}
		} catch (error) {
			if (error?.name === 'AbortError') {
				setMoonrakerTestStatus('Connection timed out after 5s.');
			} else {
				setMoonrakerTestStatus('Connection failed (likely CORS, mixed-content, or network).');
			}
		} finally {
			setIsTestingMoonraker(false);
		}
	};

	return (
		<div className="configurator-app">
			<form id="configurator" onSubmit={handleSubmit}>
				<fieldset>
					<legend>Build</legend>
					<Select label="Chassis" options={selectChassis}/>
					<Select label="Toolend" options={selectTool}/>
				</fieldset>
				<fieldset>
					<legend>Advanced Options</legend>
					<Select label="Extruder Current" options={selectExtruderCurrent}/>
					<Select label="Motor Current" options={selectMotionCurrent}/>
					<Select label="Part Cooling" options={selectPartCooling}/>
					<Select label="Chassis Fans" options={selectChassisFans}/>
					<Select label="Probe Count" options={selectProbeCount}/>
					<Select label="Homing Sensitivity" options={selectHomingSensitivity}/>
				</fieldset>
				<fieldset>
					<legend>Mods</legend>
					<Select label="Extruder" options={selectExtruder}/>
				</fieldset>
				<button type="submit">Download Config</button>
				<button type="button" onClick={handleTestMoonraker} disabled={isTestingMoonraker}>
					{isTestingMoonraker ? 'Testing Moonraker...' : 'Test Moonraker (lemon.local)'}
				</button>
				{moonrakerTestStatus ? <div className="meta">{moonrakerTestStatus}</div> : null}
			</form>
			<ConfigDiff
				baselineText={defaultPrinterCfgRef.current}
				contentText={printerCfg}
			/>
		</div>
	);
}
