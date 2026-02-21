export const chassisOptions = [{
	label: 'Rev A-D',
	alias: {
		max_x: 180,
		max_y: 180,
		max_z: 165,
		extruder_name: 'Lemonstruder 1',
		extruder_dir_pin: '!gpio13',
		extruder_rotation_distance: '22.5',
		extruder_gear_ratio: '1:1',
	},
}, {
	label: 'Rev E',
	alias: {
		max_x: 180,
		max_y: 177,
		max_z: 161,
		extruder_name: 'Endgame Lemonstruder',
		extruder_dir_pin: '!gpio13',
		extruder_rotation_distance: '42.612471',
		extruder_gear_ratio: '72:16',
	},
	isDefault: true,
}, {
	label: 'Rev F',
	alias: {
		max_x: 184,
		max_y: 185,
		max_z: 161,
		extruder_name: 'Endgame Lemonstruder',
		extruder_dir_pin: '!gpio13',
		extruder_rotation_distance: '42.612471',
		extruder_gear_ratio: '72:16',
	},
}];

export const toolOptions = [{
	title: 'Original Rev A',
	label: 'Single Duct',
	alias: {tool_name: 'Single Duct', probe_x_offset: 24, probe_y_offset: -24},
}, {
	title: 'Announced with Rev E video',
	label: 'Wraparound',
	alias: {tool_name: 'Wraparound Duct', probe_x_offset: 15, probe_y_offset: -24},
	isDefault: true,
}, {
	title: 'Separate duct, case, and shroud components',
	label: 'Lemonduct',
	alias: {tool_name: 'Wraparound Duct V2', probe_x_offset: 4.68, probe_y_offset: -19.5},
}];

export const extruderCurrentOptions = [{
	title: 'Sets extruder motor current to 0.6',
	label: 'Balanced',
	isDefault: true,
	alias: {extruder_current: '0.6'},
}, {
	title: 'Sets extruder motor current to 0.8',
	label: 'Performance',
	alias: {extruder_current: '0.8'},
}, {
	title: 'Sets extruder motor current to 1.0',
	label: 'Turbo',
	alias: {extruder_current: '1.0'},
}];

export const motionCurrentOptions = [{
	title: 'Sets motor run current to 0.6',
	label: 'Balanced',
	isDefault: true,
	alias: {motion_current: '0.6'},
}, {
	title: 'Sets motor run current to 0.8',
	label: 'Performance',
	alias: {motion_current: '0.8'},
}, {
	title: 'Sets motor run current to 1.0',
	label: 'Turbo',
	alias: {motion_current: '1.0'},
}];

export const partCoolingOptions = [{
	title: 'Sets max fan power to 100%',
	label: 'Full',
	isDefault: true,
	alias: {pcf_max_power: '1.0'},
}, {
	title: 'Sets max fan power to 80%',
	label: 'Quiet',
	alias: {pcf_max_power: '0.8'},
}];

export const chassisCoolingOptions = [{
	title: 'Sets max fan power to 100%',
	label: 'Full',
	isDefault: true,
	alias: {chassis_fan_speed: '1.0'},
}, {
	title: 'Sets max fan power to 80%',
	label: 'Quiet',
	alias: {chassis_fan_speed: '0.8'},
}];

export const probeCountOptions = [{
	title: 'For glass heat beds',
	label: '2x2',
	alias: {probe_count: '2,2'},
}, {
	title: 'For PCB heat beds',
	label: '3x3',
	isDefault: true,
	alias: {probe_count: '3,3'},
}, {
	title: 'For PCB heat beds',
	label: '4x4',
	alias: {probe_count: '4,4'},
}];

export const homingSensitivityOptions = [{
	title: 'Optimized for properly built Lemontron',
	label: 'Standard',
	isDefault: true,
	alias: {homing_sensitivity: '60'},
}, {
	title: 'Testing for problematic drivetrains',
	label: 'Extra Stiff',
	alias: {homing_sensitivity: '70'},
}];

export const extruderOptions = [{
	label: 'Stock',
	isDefault: true,
	alias: {},
}, {
	title: 'Endgame design with 17T gear mod',
	label: '17T Mod',
	alias: {
		extruder_name: 'Endgame Lemonstruder (17T)',
		extruder_dir_pin: '!gpio13',
		extruder_rotation_distance: '42.612471',
		extruder_gear_ratio: '72:17',
	},
}, {
	title: 'Externally mounted extruder used for testing purposes',
	label: 'Hummingbird',
	alias: {
		extruder_name: 'Hummingbird',
		extruder_dir_pin: 'gpio13',
		extruder_rotation_distance: '53.494165',
		extruder_gear_ratio: '44:10, 37:17',
	},
}];