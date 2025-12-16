sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"errorlogs/errorlogs/test/integration/pages/ErrorLogsList",
	"errorlogs/errorlogs/test/integration/pages/ErrorLogsObjectPage"
], function (JourneyRunner, ErrorLogsList, ErrorLogsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('errorlogs/errorlogs') + '/test/flp.html#app-preview',
        pages: {
			onTheErrorLogsList: ErrorLogsList,
			onTheErrorLogsObjectPage: ErrorLogsObjectPage
        },
        async: true
    });

    return runner;
});

