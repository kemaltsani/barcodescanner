# Barcode Scanner (SAPUI5)

A small SAPUI5 / SAP Fiori freestyle app that scans barcodes and QR codes with the device
camera, using the [`sap.ndc.BarcodeScannerButton`](https://ui5.sap.com/#/api/sap.ndc.BarcodeScannerButton) control.
It is a starting point for scanning material numbers, serial numbers or document IDs
in your own Fiori apps.

## Features

- One-tap scanning with the device camera (phone, tablet or laptop webcam)
- Manual input fallback in the scanner dialog when the camera cannot read a code
- Scan result shown on screen; the previous result is cleared on each new scan
- Messages for cancelled and failed scans (texts in `i18n.properties`)
- Ready for both deployment targets: SAP ABAP repository and SAP BTP Cloud Foundry

## Repository layout

```
barcodescannerbutton/          the app
  webapp/
    view/BarcodeScannerButton.view.xml        scanner button + result
    controller/BarcodeScannerButton.controller.js
    i18n/i18n.properties                      UI texts
    manifest.json
  xs-app.json                  routes for SAP BTP (managed approuter)
  ui5.yaml                     local preview against an SAP backend
  ui5-local.yaml               local preview with local UI5 resources
  ui5-mock.yaml                local preview with mock data
  ui5-deploy.yaml              deployment to the ABAP repository (placeholder values)
  ui5-cf.yaml                  build for SAP BTP Cloud Foundry
mta.yaml, xs-security.json     SAP BTP Cloud Foundry deployment descriptor
package.json                   MTA build and deploy scripts
```

## Requirements

- Node.js LTS with npm
- SAPUI5 1.114 or later (the `sap.ndc` library is part of SAPUI5, not OpenUI5)
- Camera access in the browser. Browsers only allow the camera on **HTTPS** pages
  (or `localhost`), so test on a phone through a deployed HTTPS URL.

## Run locally

```bash
cd barcodescannerbutton
npm install
npm run start-noflp    # standalone app
npm start              # inside the Fiori launchpad sandbox
npm run start-mock     # with mock data instead of an SAP backend
```

`ui5.yaml` proxies `/sap` to `https://your-sap-host:44300` (destination `Dev`).
Replace it with your system, or use `start-mock`. The scanner itself does not need a backend.

> **Never put user names or passwords in `ui5*.yaml` or any other committed file.**
> Keep credentials in a local `.env` file (already in `.gitignore`) or let the tooling prompt for them.

## Deploy to the SAP ABAP repository

`ui5-deploy.yaml` only contains placeholder values. Keep your real settings in a local,
git-ignored copy:

1. Copy `barcodescannerbutton/ui5-deploy.yaml` to `ui5-deploy.local.yaml` in the same folder.
2. Set `target.url` (or `target.destination`), `app.name`, `app.package` and `app.transport`.
3. Deploy:

```bash
cd barcodescannerbutton
npm run deploy-local-test   # dry run
npm run deploy-local        # build and deploy
```

## Deploy to SAP BTP Cloud Foundry

Prerequisites: Cloud Foundry CLI with the MultiApps plugin, and the
[Cloud MTA Build Tool](https://sap.github.io/cloud-mta-build-tool/) (installed by `npm install` in the root).

1. In your subaccount, create a destination named **`Dev`** that points to your SAP backend
   (only needed when the app calls OData; the scanner works without it).
2. Build and deploy from the repository root:

```bash
npm install
npm run build      # creates mta_archives/archive.mtar
cf login
npm run deploy
```

The app is then available in the HTML5 Applications list of the subaccount
(service name `FioriDemo`) and can be added to SAP Build Work Zone.

## Using the scanner in your own app

1. Add `"sap.ndc": {}` to `sap.ui5/dependencies/libs` in `manifest.json`.
2. Add the control to a view:

```xml
<mvc:View xmlns:ndc="sap.ndc" ...>
    <ndc:BarcodeScannerButton id="scanButton" scanSuccess=".onScanSuccess" scanFail=".onScanError"/>
</mvc:View>
```

3. Read the result in the controller:

```js
onScanSuccess: function (oEvent) {
    if (!oEvent.getParameter("cancelled")) {
        const sCode = oEvent.getParameter("text");   // the scanned value
    }
}
```

## License

MIT, see [LICENSE](LICENSE). The scanner view and controller are adapted from the SAPUI5 SDK
sample for `sap.ndc.BarcodeScannerButton`, see [NOTICE](NOTICE).
