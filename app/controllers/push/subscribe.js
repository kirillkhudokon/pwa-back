import { savePushSubscription } from '#app/utils/push.js';

export default async function pushSubscribe(request, response){
	try{
		const subscription = await savePushSubscription(request.auth.id, request.body);
		response.status(201).json({ subscribed: true, endpoint: subscription.endpoint });
	}
	catch(error){
		response.status(422).json(error.message);
	}
}
