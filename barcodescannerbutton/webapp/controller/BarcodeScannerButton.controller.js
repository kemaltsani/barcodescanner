sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/m/MessageToast"
], function (Controller, MessageToast) {
	"use strict";

	return Controller.extend("barcodescannerbutton.controller.BarcodeScannerButton", {

		onInit: function () {
			this._oResultText = this.byId("scanResult");

			// Clear the previous result as soon as the scan button is pressed.
			// attachBrowserEvent is registered once and survives re-rendering.
			this.byId("scanButton").attachBrowserEvent("click", function () {
				this._oResultText.setText("");
			}, this);
		},

		/**
		 * Called when the scanner returns. The event also fires when the user cancels the dialog.
		 * @param {sap.ui.base.Event} oEvent scanSuccess event of sap.ndc.BarcodeScannerButton
		 */
		onScanSuccess: function (oEvent) {
			if (oEvent.getParameter("cancelled")) {
				MessageToast.show(this._getText("scanCancelled"), { duration: 1000 });
				return;
			}
			this._oResultText.setText(oEvent.getParameter("text") || "");
		},

		onScanError: function () {
			MessageToast.show(this._getText("scanFailed"), { duration: 1000 });
		},

		/**
		 * Called while the user types a code manually in the scanner dialog.
		 * Add input validation here if needed.
		 */
		onScanLiveUpdate: function () {
		},

		_getText: function (sKey) {
			return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey);
		}
	});
});
