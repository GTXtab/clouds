import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));
export const handler = async (event) => {
    await docClient.send(new PutCommand({ TableName: process.env.TABLE_NAME, Item: { id: event.id, title: event.title, authorId: event.authorId, category: event.category } }));
    return { statusCode: 201, body: JSON.stringify({ message: "Saved!" }) };
};
