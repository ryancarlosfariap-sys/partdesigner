/// <reference path="SaveManager.ts" />
/// <reference path="Measurements.ts" />

class HistoryEntry {
	constructor(
		public description: string,
		public undo: () => void,
		public redo: () => void
	) {
	}
}

const HISTORY_LIMIT = 100;

class History {
	private undoStack: HistoryEntry[] = [];
	private redoStack: HistoryEntry[] = [];
	private batchDepth = 0;
	private pendingBatch: HistoryEntry[] = null;

	public beginBatch() {
		this.batchDepth++;
	}

	public endBatch() {
		this.batchDepth = Math.max(0, this.batchDepth - 1);
	}

	public add(entry: HistoryEntry) {
		if (this.batchDepth > 0 && this.pendingBatch != null) {
			this.pendingBatch.push(entry);
			return;
		}
		this.commitEntry(entry);
	}

	public beginCollect() {
		this.batchDepth++;
		this.pendingBatch = [];
	}

	public endCollect() {
		this.batchDepth = Math.max(0, this.batchDepth - 1);
		if (this.batchDepth == 0 && this.pendingBatch != null) {
			let batch = this.pendingBatch;
			this.pendingBatch = null;
			if (batch.length == 0) {
				return;
			}
			if (batch.length == 1) {
				this.commitEntry(batch[0]);
				return;
			}
			this.commitEntry(new HistoryEntry(
				batch[batch.length - 1].description,
				() => { for (let i = batch.length - 1; i >= 0; i--) batch[i].undo(); },
				() => { for (let entry of batch) entry.redo(); }
			));
		}
	}

	private commitEntry(entry: HistoryEntry) {
		this.undoStack.push(entry);
		if (this.undoStack.length > HISTORY_LIMIT) {
			this.undoStack.shift();
		}
		this.redoStack = [];
	}

	public canUndo(): boolean {
		return this.undoStack.length > 0;
	}

	public canRedo(): boolean {
		return this.redoStack.length > 0;
	}

	public undo(): HistoryEntry {
		let entry = this.undoStack.pop();
		if (entry != null) {
			entry.undo();
			this.redoStack.push(entry);
		}
		return entry;
	}

	public redo(): HistoryEntry {
		let entry = this.redoStack.pop();
		if (entry != null) {
			entry.redo();
			this.undoStack.push(entry);
		}
		return entry;
	}

	public clear() {
		this.undoStack = [];
		this.redoStack = [];
	}
}
