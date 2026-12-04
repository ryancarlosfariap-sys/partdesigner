/// <reference path="../model/Part.ts" />

interface SavedProject {
	part: string;
	name: string;
	measurements: { [key: string]: number };
}

const STORAGE_KEY = "partdesigner.project";

class SaveManager {
	private storage: Storage;
	public available: boolean;

	constructor() {
		this.available = false;
		try {
			this.storage = window.localStorage;
			let testKey = "partdesigner.test";
			this.storage.setItem(testKey, "1");
			this.storage.removeItem(testKey);
			this.available = true;
		} catch (e) {
			this.available = false;
		}
	}

	public save(part: Part, name: string, measurements: Measurements) {
		if (!this.available) {
			return;
		}
		try {
			let data: SavedProject = {
				part: part.toString(),
				name: name,
				measurements: this.serializeMeasurements(measurements)
			};
			this.storage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch (e) {
			// Storage may be full or unavailable; saving is best effort
		}
	}

	public load(): SavedProject {
		if (!this.available) {
			return null;
		}
		try {
			let raw = this.storage.getItem(STORAGE_KEY);
			if (raw == null) {
				return null;
			}
			let data = JSON.parse(raw);
			if (typeof data.part != "string" || typeof data.name != "string" || typeof data.measurements != "object") {
				return null;
			}
			return data;
		} catch (e) {
			return null;
		}
	}

	public clear() {
		if (!this.available) {
			return;
		}
		try {
			this.storage.removeItem(STORAGE_KEY);
		} catch (e) {
		}
	}

	private serializeMeasurements(measurements: Measurements): { [key: string]: number } {
		let result: { [key: string]: number } = {};
		for (let namedMeasurement of NAMED_MEASUREMENTS) {
			result[namedMeasurement.getName()] = measurements[namedMeasurement.getName()];
		}
		return result;
	}

	public applyMeasurements(saved: SavedProject, measurements: Measurements) {
		if (saved == null || saved.measurements == null) {
			return;
		}
		for (let namedMeasurement of NAMED_MEASUREMENTS) {
			let name = namedMeasurement.getName();
			let value = saved.measurements[name];
			if (typeof value == "number" && isFinite(value) && value >= 0) {
				measurements[name] = value;
			}
		}
		measurements.enforceConstraints();
	}
}
