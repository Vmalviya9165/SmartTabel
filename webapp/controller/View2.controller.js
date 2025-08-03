sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View2", {
        onInit() {
        },
        onPreviousPge:function(){
            this.getOwnerComponent().getRouter().navTo("View1");
        },
        onDelete: function () {
            const oTable = this.getView().byId("_IDGenTable");
            const oModel = this.getView().getModel();
            oModel.setUseBatch(false);
        
            const aSelectedItems = oTable.getSelectedItems();
        
            if (aSelectedItems.length === 0) {
                sap.m.MessageToast.show("Please select at least one item.");
                return;
            }
        
            aSelectedItems.forEach(item => {
                const oContext = item.getBindingContext();
                const productId = oContext.getProperty("ProductID");
        
                oModel.remove("/Products(" + productId + ")", {
                    success: function () {
                        sap.m.MessageToast.show("Deleted ProductID: " + productId);
                        // Optional: refresh model binding
                        oTable.getBinding("items").refresh();
                    },
                    error: function (err) {
                        console.error("Error deleting ProductID:", productId, err);
                        sap.m.MessageToast.show("Delete failed for ProductID: " + productId);
                    }
                });
            });
        }
        
    });
});