sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"riskmangement/risks/test/integration/pages/RisksList",
	"riskmangement/risks/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('riskmangement/risks') + '/test/flpSandbox.html#riskmangementrisks-tile',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

