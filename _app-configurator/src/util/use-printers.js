import { useEffect, useState } from 'react';
import { normalizeMoonrakerUrl } from './send-to-klipper.js';

const PRINTERS_STORAGE_KEY = 'configurator_printers_v1';
export const ADD_PRINTER_VALUE = '__add_printer__';

const parsePrinters = () => {
	try {
		const raw = window.localStorage.getItem(PRINTERS_STORAGE_KEY);
		if (!raw) return [];
		return JSON.parse(raw);
	} catch {
		return [];
	}
};

export function usePrinters({onInvalidUrl}) {
	const parsed = parsePrinters();

	const [printers, setPrinters] = useState(parsed);
	const [selectedPrinterId, setSelectedPrinterId] = useState(parsed.length ? parsed[0]._id : null);

	useEffect(() => { // Persist state on change
		window.localStorage.setItem(PRINTERS_STORAGE_KEY, JSON.stringify(printers));
	}, [printers]);

	const selectedPrinter = printers.find((printer) => printer._id === selectedPrinterId) || null;

	return {
		printers,
		selectedPrinter,
		changePrinter(e) {
			const id = e.target.value;

			if (id !== ADD_PRINTER_VALUE) {
				setSelectedPrinterId(id);
				return;
			}

			const title = [
				'Network Configuration:',
				'- Install tailscale on printer & client',
				'- sudo tailscale serve --https=443 http://127.0.0.1:80',
				'- Edit moonraker.conf',
				'  - Insert tailscale URL and https://lemontron.com in cors_domains',
				'  - Insert 0.0.0.0/0 and ::/0 in trusted_clients',
			];
			const inputUrl = window.prompt(title.join('\n'), 'https://')?.trim();
			if (!inputUrl) return;

			const normalizedUrl = normalizeMoonrakerUrl(inputUrl);
			if (!normalizedUrl) {
				onInvalidUrl?.('Printer URL is invalid.');
				return;
			}

			let printerName = new URL(normalizedUrl).host;
			const name = printerName.split('.')[0];
			const existing = printers.find(r => r.name.toLowerCase() === name.toLowerCase());
			const nextPrinter = {
				'_id': existing?._id || crypto.randomUUID(),
				name,
				'url': normalizedUrl,
			};
			const nextPrinters = existing
				? printers.map(r => (r._id === existing._id ? nextPrinter : r))
				: [...printers, nextPrinter];
			setPrinters(nextPrinters);
			setSelectedPrinterId(nextPrinter._id);
		},
	};
}
