const earlyAlias = {
	max_x: 180,
	max_y: 180,
	max_z: 165,
	extruder_name: 'Lemonstruder 1',
	extruder_dir_pin: '!gpio13',
	extruder_rotation_distance: '22.5',
	extruder_gear_ratio: '1:1',
};

export const chassisOptions = [{
	_id: 'a',
	name: 'Rev A',
	alias: earlyAlias,
}, {
	_id: 'b',
	name: 'Rev B',
	alias: earlyAlias,
}, {
	_id: 'c',
	name: 'Rev C',
	alias: earlyAlias,
}, {
	_id: 'd',
	name: 'Rev D',
	alias: earlyAlias,
}, {
	_id: 'e',
	name: 'Rev E',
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
	_id: 'f',
	name: 'Rev F',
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
	_id: 'single-duct',
	name: 'Single Duct',
	alias: {tool_name: 'Single Duct', probe_x_offset: 24, probe_y_offset: -24},
}, {
	_id: 'wraparound',
	name: 'Wraparound',
	description: 'Announced with Rev E video',
	alias: {tool_name: 'Wraparound Duct', probe_x_offset: 15, probe_y_offset: -24},
	isDefault: true,
}, {
	_id: 'ducty',
	name: 'Ducty',
	description: 'Separate duct, case, and shroud components',
	alias: {tool_name: 'Ducty', probe_x_offset: 4.68, probe_y_offset: -19.5},
}];

export const extruderCurrentOptions = [{
	_id: 'balanced',
	name: 'Balanced',
	isDefault: true,
	alias: {extruder_current: 0.6},
}, {
	_id: 'performance',
	name: 'Performance',
	alias: {extruder_current: '0.8'},
}, {
	_id: 'turbo',
	name: 'Turbo',
	alias: {extruder_current: '1.0'},
}];

export const motionCurrentOptions = [{
	_id: 'balanced',
	name: 'Balanced',
	alias: {motion_current: 0.6},
	isDefault: true,
}, {
	_id: 'performance',
	name: 'Performance',
	alias: {motion_current: 0.8},
}, {
	_id: 'turbo',
	name: 'Turbo',
	alias: {motion_current: 1.0},
}];

export const partCoolingOptions = [{
	_id: 'full',
	name: 'Full',
	isDefault: true,
	alias: {pcf_max_power: 1.0},
}, {
	_id: 'quiet',
	name: 'Quiet',
	alias: {pcf_max_power: 0.8},
}];

export const chassisCoolingOptions = [{
	_id: 'full',
	name: 'Full',
	isDefault: true,
	alias: {chassis_fan_speed: 1.0},
}, {
	_id: 'quiet',
	name: 'Quiet',
	alias: {chassis_fan_speed: 0.8},
}];

export const probeCountOptions = [{
	_id: '2x2',
	name: '2x2',
	description: 'For glass heat beds',
	alias: {probe_count: '2,2'},
}, {
	_id: '3x3',
	name: '3x3',
	description: 'For PCB heat beds',
	isDefault: true,
	alias: {probe_count: '3,3'},
}, {
	_id: '4x4',
	name: '4x4',
	description: 'For PCB heat beds',
	alias: {probe_count: '4,4'},
}];

export const homingSensitivityOptions = [{
	_id: 'standard',
	name: 'Standard',
	description: 'Optimized for properly built Lemontron',
	isDefault: true,
	alias: {homing_sensitivity: 60},
}, {
	_id: 'stiff',
	name: 'Extra Stiff',
	description: 'Testing for problematic drivetrains',
	alias: {homing_sensitivity: 70},
}];

export const extruderOptions = [{
	_id: 'na',
	name: 'Stock',
	isDefault: true,
	alias: {},
}, {
	_id: 'endgame-lemontruder-17t',
	name: '17T Mod',
	description: 'Endgame design with 17T gear mod',
	alias: {
		extruder_name: 'Endgame Lemonstruder (17T)',
		extruder_dir_pin: '!gpio13',
		extruder_rotation_distance: '42.612471',
		extruder_gear_ratio: '72:17',
	},
}, {
	_id: 'hummingbird',
	name: 'Hummingbird',
	description: 'Externally mounted extruder used for testing purposes',
	alias: {
		extruder_name: 'Hummingbird',
		extruder_dir_pin: 'gpio13',
		extruder_rotation_distance: '53.494165',
		extruder_gear_ratio: '44:10, 37:17',
	},
}];