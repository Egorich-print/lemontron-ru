import JSZip from 'jszip';
import macrosCfgTemplate from '../templates/positron_macros.cfg?raw';

export async function downloadZip(printerCfg) {
	const zip = new JSZip();

	zip.file('printer.cfg', printerCfg);
	zip.file('positron_macros.cfg', macrosCfgTemplate);

	const blob = await zip.generateAsync({type: 'blob'});
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement('a');

	anchor.href = url;
	anchor.download = 'lemontron-config.zip';
	document.body.appendChild(anchor);
	anchor.click();
	document.body.removeChild(anchor);
	URL.revokeObjectURL(url);
}
