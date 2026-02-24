import webPush from 'web-push';
import {
	PUSH_VAPID_PRIVATE_KEY,
	PUSH_VAPID_PUBLIC_KEY,
	PUSH_VAPID_SUBJECT
} from '#app/config/push.js';
import PushSubscription from '#app/models/pushSubscription.js';

let vapidKeys = null;

function ensureVapidKeys(){
	if(vapidKeys){
		return vapidKeys;
	}

	if(PUSH_VAPID_PUBLIC_KEY && PUSH_VAPID_PRIVATE_KEY){
		vapidKeys = {
			publicKey: PUSH_VAPID_PUBLIC_KEY,
			privateKey: PUSH_VAPID_PRIVATE_KEY
		};
	}
	else{
		vapidKeys = webPush.generateVAPIDKeys();
	}

	webPush.setVapidDetails(PUSH_VAPID_SUBJECT, vapidKeys.publicKey, vapidKeys.privateKey);

	return vapidKeys;
}

export function getVapidPublicKey(){
	return ensureVapidKeys().publicKey;
}

export async function savePushSubscription(userId, subscription){
	if(!subscription || typeof subscription !== 'object'){
		throw new Error('Invalid push subscription payload');
	}

	if(typeof subscription.endpoint !== 'string' || subscription.endpoint.length === 0){
		throw new Error('Push subscription endpoint is required');
	}

	if(!subscription.keys || typeof subscription.keys !== 'object'){
		throw new Error('Push subscription keys are required');
	}

	await PushSubscription.upsert({
		UserId: userId,
		endpoint: subscription.endpoint,
		subscription: JSON.stringify(subscription)
	});

	return subscription;
}

export async function removePushSubscription(userId, payload){
	const { endpoint } = payload

	if(typeof endpoint !== 'string' || endpoint.length === 0){
		throw new Error('Push subscription endpoint is required');
	}

	const deleted = await PushSubscription.destroy({
		where: {
			UserId: userId,
			endpoint
		}
	});

	return {
		endpoint,
		deleted: deleted > 0
	};
}

export async function sendPushToUser(userId, payload){
	ensureVapidKeys();

	const subscriptions = await PushSubscription.findAll({ where: { UserId: userId } });
	const serializedPayload = JSON.stringify(payload ?? {});

	for(const storedSubscription of subscriptions){
		try{
      await webPush.sendNotification(JSON.parse(storedSubscription.subscription), serializedPayload);
		}
		catch(e){
      console.error('Failed to send push notification, removing subscription', e);
			await storedSubscription.destroy();
		}
	}
}
