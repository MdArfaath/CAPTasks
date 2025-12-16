sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"auditlogs/auditlogs/test/integration/pages/AuditLogsList",
	"auditlogs/auditlogs/test/integration/pages/AuditLogsObjectPage"
], function (JourneyRunner, AuditLogsList, AuditLogsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('auditlogs/auditlogs') + '/test/flp.html#app-preview',
        pages: {
			onTheAuditLogsList: AuditLogsList,
			onTheAuditLogsObjectPage: AuditLogsObjectPage
        },
        async: true
    });

    return runner;
});

