function createMoonrakerFormData(fileName, content) {
	const formData = new FormData();
	formData.append('root', 'config');
	formData.append('print', 'false');
	formData.append('file', new Blob([content], {type: 'text/plain'}), fileName);
	return formData;
}

async function uploadMoonrakerFile(baseUrl, fileName, content) {
	const response = await fetch(`${baseUrl}/server/files/upload`, {
		method: 'POST',
		body: createMoonrakerFormData(fileName, content),
	});

	if (!response.ok) {
		throw new Error(`${fileName}: HTTP ${response.status}`);
	}
}

export function normalizeMoonrakerUrl(inputUrl) {
	return inputUrl.trim().replace(/\/+$/, '');
}

export async function sendConfigToKlipper({baseUrl, printerCfg, macrosCfgTemplate, onStatus}) {
	onStatus?.(`Sending config files to ${baseUrl} ...`);
	await uploadMoonrakerFile(baseUrl, 'printer.cfg', printerCfg);
	onStatus?.('Uploaded printer.cfg, sending positron_macros.cfg ...');
	await uploadMoonrakerFile(baseUrl, 'positron_macros.cfg', macrosCfgTemplate);
}
