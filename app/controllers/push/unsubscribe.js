import { removePushSubscription } from '#app/utils/push.js';

export default async function pushUnsubscribe(request, response){
	try{
		const result = await removePushSubscription(request.auth.id, request.body);
		response.json({ unsubscribed: true, endpoint: result.endpoint, deleted: result.deleted });
	}
	catch(error){
		response.status(422).json(error.message);
	}
}
