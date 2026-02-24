import { getVapidPublicKey } from '#app/utils/push.js';

export default async function pushPublicKey(_, response){
	response.json({ publicKey: getVapidPublicKey() });
}
