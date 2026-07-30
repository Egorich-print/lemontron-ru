import { Fragment, useRef, useState } from 'react';
import Mustache from 'mustache';
import { Select } from './components/Select.jsx';
import { IconButton } from './components/IconButton.jsx';
import { ConfigDiff } from './components/ConfigDiff.jsx';
import { ControlGroup } from './components/ControlGroup.jsx';
import { downloadZip } from './util/download-zip.js';
import { sendConfigToKlipper } from './util/send-to-klipper.js';
import { ADD_PRINTER_VALUE, usePrinters } from './util/use-printers.js';
import { NULL, useStoredConfigs } from './util/use-stored-configs.js';
import { useOptions } from './util/use-options.js';
import printerCfgTemplate from './templates/printer.cfg?raw';
import macrosCfgTemplate from './templates/positron_macros.cfg?raw';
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
import { Button } from './components/Button.jsx';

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

	const {
		configs,
		selectedConfigId,
		selectedConfigValues,
		handlePresetChange,
		renameConfig,
		deleteSelectedConfig,
		saveConfig,
	} = useStoredConfigs({
		selectChassis,
		selectTool,
		selectExtruderCurrent,
		selectMotionCurrent,
		selectPartCooling,
		selectChassisFans,
		selectProbeCount,
		selectHomingSensitivity,
		selectExtruder,
	});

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

	const [klipperSendStatus, setKlipperSendStatus] = useState('');
	const [isSendingToKlipper, setIsSendingToKlipper] = useState(false);

	const {printers, selectedPrinter, changePrinter} = usePrinters({
		onInvalidUrl: setKlipperSendStatus,
	});

	const downloadFile = () => downloadZip(printerCfg);

	const handleSendToKlipper = async () => {
		setIsSendingToKlipper(true);
		setKlipperSendStatus(`Sending config files to ${selectedPrinter.name} (${selectedPrinter.url}) ...`);
		try {
			await sendConfigToKlipper({
				baseUrl: selectedPrinter.url,
				printerCfg,
				macrosCfgTemplate,
				onStatus: setKlipperSendStatus,
			});
			setKlipperSendStatus(`Config uploaded successfully to ${selectedPrinter.url}`);
		} catch (error) {
			setKlipperSendStatus(`Send failed: ${error.message}. Check CORS/auth/network.`);
		} finally {
			setIsSendingToKlipper(false);
		}
	};

	return (
		<Fragment>
			<div className="configurator-app">
				<ControlGroup
					children={
						<select value={selectedConfigId || NULL} onChange={handlePresetChange}>
							<option value={NULL} disabled>New Config</option>
							{configs.map(r => (
								<option key={r._id} value={r._id} children={r.name}/>
							))}
						</select>
					}
					RightComponent={
						<Fragment>
							<IconButton icon="save" title="Save" onClick={saveConfig}/>
							{selectedConfigId ? (
								<Fragment>
									<IconButton icon="edit" title="Rename" onClick={renameConfig}/>
									<IconButton icon="delete" title="Delete" onClick={deleteSelectedConfig}/>
								</Fragment>
							) : null}
						</Fragment>
					}
				/>
				<div className="configurator-app-body">
					<div className="configurator-sidebar">
						<fieldset>
							<legend>Build</legend>
							<Select
								name="Chassis"
								options={selectChassis}
								initial={selectedConfigValues.chassis}
							/>
							<Select
								name="Toolend"
								options={selectTool}
								initial={selectedConfigValues.tool}
							/>
						</fieldset>
						<fieldset>
							<legend>Advanced Options</legend>
							<Select
								name="Extruder Current"
								options={selectExtruderCurrent}
								initial={selectedConfigValues.extruderCurrent}
							/>
							<Select
								name="Motor Current"
								options={selectMotionCurrent}
								initial={selectedConfigValues.motionCurrent}
							/>
							<Select
								name="Part Cooling"
								options={selectPartCooling}
								initial={selectedConfigValues.partCooling}
							/>
							<Select
								name="Chassis Fans"
								options={selectChassisFans}
								initial={selectedConfigValues.chassisFans}
							/>
							<Select
								name="Probe Count"
								options={selectProbeCount}
								initial={selectedConfigValues.probeCount}
							/>
							<Select
								name="Homing Sensitivity"
								options={selectHomingSensitivity}
								initial={selectedConfigValues.homingSensitivity}
							/>
						</fieldset>
						<fieldset>
							<legend>Mods</legend>
							<Select
								name="Extruder"
								options={selectExtruder}
								initial={selectedConfigValues.extruder}
							/>
						</fieldset>
					</div>
					<ConfigDiff
						baselineText={defaultPrinterCfgRef.current}
						contentText={printerCfg}
					/>
				</div>
				<div className="toolbar-group">
					<Button icon="download" title="Download" onClick={downloadFile}/>
					<ControlGroup
						icon="wifi"
						RightComponent={
							<IconButton
								icon="send"
								onClick={handleSendToKlipper}
								disabled={isSendingToKlipper}
							/>
						}
						children={
							<select value={selectedPrinter?._id || NULL} onChange={changePrinter}>
								{printers.length ? null : <option value={NULL} disabled>No printer</option>}
								{printers.map(r => (
									<option key={r._id} value={r._id}>{r.name}</option>
								))}
								<option value={ADD_PRINTER_VALUE}>Add printer...</option>
							</select>
						}
					/>
				</div>
				{klipperSendStatus ? <div className="meta">{klipperSendStatus}</div> : null}
			</div>
		</Fragment>
	);
}
