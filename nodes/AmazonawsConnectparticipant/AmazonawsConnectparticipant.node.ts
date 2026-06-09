import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsConnectparticipant implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Connectparticipant',
		name: 'N8nDevAmazonawsConnectparticipant',
		icon: { light: 'file:./amazonaws-connectparticipant.png', dark: 'file:./amazonaws-connectparticipant.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon Connect: omnichannel cloud contact center for scalable, cost-effective customer service.',
		defaults: { name: 'Amazonaws Connectparticipant' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsConnectparticipantApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
