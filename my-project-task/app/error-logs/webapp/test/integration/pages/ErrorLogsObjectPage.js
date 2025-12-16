sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'errorlogs.errorlogs',
            componentId: 'ErrorLogsObjectPage',
            contextPath: '/ErrorLogs'
        },
        CustomPageDefinitions
    );
});