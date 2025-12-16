// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], (Controller) => {
//     "use strict";

//     return Controller.extend("pobasic.potask.controller.View1", {
//         onInit() {
//         }
//     });
// });

sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
  "use strict";

  return Controller.extend("pobasic.potask.controller.View1", {

    onInit: function () {
  this._createMode = false;

  const oViewModel = new sap.ui.model.json.JSONModel({
    editMode: false
  });

  this.getView().setModel(oViewModel, "viewModel");
},

    onCreate: function () {
      const oModel = this.getView().getModel();

      this._createMode = true;

      oModel.create("/PoHeaders", {
        poNumber: "PO-" + Date.now(),
        vendor: "NEW_VENDOR",
        status: "NEW",
        totalAmt: 0
      });
    },

    onDelete: function () {
      const oTable = this.byId("poTable");
      const oItem  = oTable.getSelectedItem();
      if (!oItem) return;

      oItem.getBindingContext().delete();
    },

    onHeaderPress: function (oEvent) {
  const ctx = oEvent.getSource().getBindingContext();

  this.getView().bindElement(ctx.getPath());

  const id = ctx.getProperty("ID");

  this.getOwnerComponent()
      .getRouter()
      .navTo("Item", { id });
},

     onEdit: function () {
      this.getView()
        .getModel("viewModel")
        .setProperty("/editMode", true);
    },

    onSave: function () {
      this.getView().getModel().submitChanges();
      this.getView()
        .getModel("viewModel")
        .setProperty("/editMode", false);
    },

    onCancel: function () {
      this.getView().getModel().resetChanges();
      this.getView()
        .getModel("viewModel")
        .setProperty("/editMode", false);
    }
});
});
