sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("com.demo.po.controller.Item", {

    onInit: function () {
      this.getOwnerComponent()
          .getRouter()
          .getRoute("Item")
          .attachPatternMatched(this._onMatched, this);
    },

    _onMatched: function (oEvent) {
      const id = oEvent.getParameter("arguments").id;

      this.getView().bindElement({
        path: `/PoHeaders(${id})`
      });
    }

  });
});