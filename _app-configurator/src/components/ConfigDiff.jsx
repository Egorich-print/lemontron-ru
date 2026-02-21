import { useMemo, useState } from 'react';

export function createUnifiedDiff(previousText, currentText) {
	const previousLines = previousText.split('\n');
	const currentLines = currentText.split('\n');
	const maxLines = Math.max(previousLines.length, currentLines.length);
	const diffLines = [];

	for (let index = 0; index < maxLines; index += 1) {
		const previousLine = previousLines[index], currentLine = currentLines[index];

		if (previousLine === currentLine) {
			diffLines.push({type: 'context', text: ` ${currentLine ?? ''}`});
		} else {
			if (previousLine !== undefined) diffLines.push({type: 'removed', text: `-${previousLine}`});
			if (currentLine !== undefined) diffLines.push({type: 'added', text: `+${currentLine}`});
		}
	}
	return diffLines;
}

export function ConfigDiff({baselineText, contentText}) {
	const [showOnlyChanges, setShowOnlyChanges] = useState(true);
	const diffLines = useMemo(() => {
		return createUnifiedDiff(baselineText, contentText);
	}, [baselineText, contentText]);

	const visibleLines = useMemo(() => {
		if (!showOnlyChanges) return diffLines;
		return diffLines.filter(line => line.type === 'removed' || line.type === 'added');
	}, [diffLines, showOnlyChanges]);

	return (
		<div className="config-diff">
			<div className="config-diff-title">
				<span>printer.cfg diff (Default -&gt; Current)</span>
				<label className="config-diff-toggle">
					<input
						type="checkbox"
						checked={showOnlyChanges}
						onChange={(event) => setShowOnlyChanges(event.target.checked)}
					/>
					<span>Only Changes</span>
				</label>
			</div>
			<pre className="config-diff-pre">
				{visibleLines.map((line, index) => (
					<span key={`${line.type}-${index}`} className={`config-diff-line ${line.type}`}>
						{line.text}
					</span>
				))}
			</pre>
		</div>
	);
}
