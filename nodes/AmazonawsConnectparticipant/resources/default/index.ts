import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Complete Attachment Upload",
					"value": "Complete Attachment Upload",
					"action": "Complete Attachment Upload",
					"description": "<p>Allows you to confirm that the attachment has been uploaded using the pre-signed URL provided in StartAttachmentUpload API. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/complete-attachment-upload#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Create Participant Connection",
					"value": "Create Participant Connection",
					"action": "Create Participant Connection",
					"description": "<p>Creates the participant's connection. </p> <note> <p> <code>ParticipantToken</code> is used for invoking this API instead of <code>ConnectionToken</code>.</p> </note> <p>The participant token is valid for the lifetime of the participant – until they are part of a contact.</p> <p>The response URL for <code>WEBSOCKET</code> Type has a connect expiry timeout of 100s. Clients must manually connect to the returned websocket URL and subscribe to the desired topic. </p> <p>For chat, you need to publish the following on the established websocket connection:</p> <p> <code>{\"topic\":\"aws/subscribe\",\"content\":{\"topics\":[\"aws/chat\"]}}</code> </p> <p>Upon websocket URL expiry, as specified in the response ConnectionExpiry parameter, clients need to call this API again to obtain a new websocket URL and perform the same steps as before.</p> <p> <b>Message streaming support</b>: This API can also be used together with the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_StartContactStreaming.html\">StartContactStreaming</a> API to create a participant connection for chat contacts that are not using a websocket. For more information about message streaming, <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat-message-streaming.html\">Enable real-time chat message streaming</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <p> <b>Feature specifications</b>: For information about feature specifications, such as the allowed number of open websocket connections per participant, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#feature-limits\">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/connection#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Disconnect Participant",
					"value": "Disconnect Participant",
					"action": "Disconnect Participant",
					"description": "<p>Disconnects a participant. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/disconnect#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Get Attachment",
					"value": "Get Attachment",
					"action": "Get Attachment",
					"description": "<p>Provides a pre-signed URL for download of a completed attachment. This is an asynchronous API for use with active contacts.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/attachment#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Get Transcript",
					"value": "Get Transcript",
					"action": "Get Transcript",
					"description": "<p>Retrieves a transcript of the session, including details about any attachments. For information about accessing past chat contact transcripts for a persistent chat, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html\">Enable persistent chat</a>. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/transcript#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Send Event",
					"value": "Send Event",
					"action": "Send Event",
					"description": "<p>Sends an event. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/event#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Send Message",
					"value": "Send Message",
					"action": "Send Message",
					"description": "<p>Sends a message.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/message#X-Amz-Bearer"
						}
					}
				},
				{
					"name": "Start Attachment Upload",
					"value": "Start Attachment Upload",
					"action": "Start Attachment Upload",
					"description": "<p>Provides a pre-signed Amazon S3 URL in response for uploading the file directly to S3.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 authentication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/participant/start-attachment-upload#X-Amz-Bearer"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /participant/complete-attachment-upload#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Complete Attachment Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Complete Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attachment Ids",
			"name": "AttachmentIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of unique identifiers for the attachments.",
			"routing": {
				"send": {
					"property": "AttachmentIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Complete Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Complete Attachment Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Complete Attachment Upload"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/connection#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "<p>This is a header parameter.</p> <p>The ParticipantToken as obtained from <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_StartChatContact.html\">StartChatContact</a> API response.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant Connection"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "Type",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.",
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant Connection"
					]
				}
			}
		},
		{
			"displayName": "Connect Participant",
			"name": "ConnectParticipant",
			"type": "boolean",
			"default": true,
			"description": "Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.",
			"routing": {
				"send": {
					"property": "ConnectParticipant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/disconnect#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disconnect Participant"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disconnect Participant"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disconnect Participant"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disconnect Participant"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/attachment#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Attachment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Attachment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attachment ID",
			"name": "AttachmentId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the attachment.",
			"routing": {
				"send": {
					"property": "AttachmentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Attachment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Attachment"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/transcript#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Contact ID",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The contactId from the current contact chain for which transcript is needed.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in the page. Default: 10. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Scan Direction",
			"name": "ScanDirection",
			"type": "options",
			"default": "FORWARD",
			"description": "The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ",
			"options": [
				{
					"name": "FORWARD",
					"value": "FORWARD"
				},
				{
					"name": "BACKWARD",
					"value": "BACKWARD"
				}
			],
			"routing": {
				"send": {
					"property": "ScanDirection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "SortOrder",
			"type": "options",
			"default": "DESCENDING",
			"description": "The sort order for the records. Default: DESCENDING.",
			"options": [
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				},
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				}
			],
			"routing": {
				"send": {
					"property": "SortOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Start Position",
			"name": "StartPosition",
			"type": "json",
			"default": "{\n  \"AbsoluteTime\": {},\n  \"MostRecent\": {}\n}",
			"description": "A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ",
			"routing": {
				"send": {
					"property": "StartPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Transcript"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/event#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "ContentType",
			"type": "string",
			"default": "",
			"description": "<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ContentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: \"{\\\"messageId\\\":\\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\\"}\"</p>",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Event"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/message#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "ContentType",
			"type": "string",
			"default": "",
			"description": "The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.",
			"routing": {
				"send": {
					"property": "ContentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Message"
					]
				}
			}
		},
		{
			"displayName": "POST /participant/start-attachment-upload#X-Amz-Bearer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"displayName": "X Amz Bearer",
			"name": "X-Amz-Bearer",
			"required": true,
			"description": "The authentication token associated with the participant's connection.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Bearer": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "ContentType",
			"type": "string",
			"default": "",
			"description": "Describes the MIME file type of the attachment. For a list of supported file types, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html\">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.",
			"routing": {
				"send": {
					"property": "ContentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attachment Size In Bytes",
			"name": "AttachmentSizeInBytes",
			"type": "number",
			"default": 0,
			"description": "The size of the attachment in bytes.",
			"routing": {
				"send": {
					"property": "AttachmentSizeInBytes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attachment Name",
			"name": "AttachmentName",
			"type": "string",
			"default": "",
			"description": "A case-sensitive name of the attachment being uploaded.",
			"routing": {
				"send": {
					"property": "AttachmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Attachment Upload"
					]
				}
			}
		},
];
